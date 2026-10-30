import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

async function run() {
  const screenshotsDir = 'd:/Poo/Site A/docs/screenshots';
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ]);

  await new Promise((r) => setTimeout(r, 2000));

  try {
    const versionRes = await fetch('http://127.0.0.1:9222/json/version');
    const versionData = await versionRes.json();

    const ws = new WebSocket(versionData.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        const handler = (e) => {
          const data = JSON.parse(e.data);
          if (data.id === id) {
            ws.removeEventListener('message', handler);
            resolve(data.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    const { targetId } = await send('Target.createTarget', { url: 'http://localhost:5173/' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });

    function sendSession(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        const handler = (e) => {
          const data = JSON.parse(e.data);
          if (data.id === id) {
            ws.removeEventListener('message', handler);
            resolve(data.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, sessionId, method, params }));
      });
    }

    await sendSession('Page.enable');

    const viewports = [
      { name: 'desktop', width: 1440, height: 900, mobile: false },
      { name: 'laptop', width: 1024, height: 768, mobile: false },
      { name: 'tablet', width: 768, height: 1024, mobile: false },
      { name: 'mobile', width: 390, height: 844, mobile: true },
    ];

    const pages = [
      { name: 'home', path: '/' },
      { name: 'products', path: '/products' },
      { name: 'quality', path: '/quality' },
      { name: 'about', path: '/about' },
      { name: 'contact', path: '/contact' },
      { name: 'sample', path: '/request-sample' },
    ];

    for (const vp of viewports) {
      await sendSession('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const page of pages) {
        await sendSession('Page.navigate', { url: `http://localhost:5173${page.path}` });
        // Wait for page rendering and images to settle
        await new Promise((r) => setTimeout(r, 2000));

        // Evaluate images readiness
        await sendSession('Runtime.evaluate', {
          expression: `Promise.all(Array.from(document.images).filter(img => !img.complete).map(img => new Promise(resolve => { img.onload = img.onerror = resolve; })))`,
          awaitPromise: true,
        });

        // Capture screenshot
        const { data } = await sendSession('Page.captureScreenshot', {
          format: 'png',
          clip: {
            x: 0,
            y: 0,
            width: vp.width,
            height: vp.height,
            scale: 1,
          },
        });

        const filename = `after_${page.name}_${vp.name}.png`;
        const filepath = path.join(screenshotsDir, filename);
        fs.writeFileSync(filepath, Buffer.from(data, 'base64'));
        console.log(`Saved screenshot: ${filename} (${vp.width}x${vp.height})`);
      }
    }

    ws.close();
  } catch (err) {
    console.error('Error in capture-all-cdp:', err);
  } finally {
    chromeProc.kill();
    process.exit(0);
  }
}

run();
