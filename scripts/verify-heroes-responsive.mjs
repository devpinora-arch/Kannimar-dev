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
    '--remote-debugging-port=9333',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ]);

  await new Promise((r) => setTimeout(r, 2000));

  try {
    const versionRes = await fetch('http://127.0.0.1:9333/json/version');
    const versionData = await versionRes.json();
    console.log('Connected to Chrome WebSocket on port 9333');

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
    ];

    const verificationResults = [];

    for (const vp of viewports) {
      await sendSession('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const page of pages) {
        await sendSession('Page.navigate', { url: `http://localhost:5173${page.path}` });
        await new Promise((r) => setTimeout(r, 2000));

        // Get computed style and layout info
        const evalRes = await sendSession('Runtime.evaluate', {
          expression: `(() => {
            const h1 = document.querySelector('h1');
            const p = document.querySelector('section p');
            const h1Style = h1 ? window.getComputedStyle(h1) : null;
            const pStyle = p ? window.getComputedStyle(p) : null;
            const h1Rect = h1 ? h1.getBoundingClientRect() : null;
            const docWidth = document.documentElement.clientWidth;
            const scrollWidth = document.documentElement.scrollWidth;

            return {
              viewport: '${vp.name}',
              page: '${page.name}',
              h1Text: h1 ? h1.innerText.replace(/\\n/g, ' ') : null,
              h1Color: h1Style ? h1Style.color : null,
              h1FontSize: h1Style ? h1Style.fontSize : null,
              h1FontWeight: h1Style ? h1Style.fontWeight : null,
              h1DropShadow: h1Style ? h1Style.filter : null,
              pColor: pStyle ? pStyle.color : null,
              h1Width: h1Rect ? Math.round(h1Rect.width) : null,
              docWidth,
              scrollWidth,
              hasHorizontalOverflow: scrollWidth > docWidth
            };
          })()`,
          returnByValue: true,
        });

        verificationResults.push(evalRes.result.value);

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
        console.log(`Saved screenshot: ${filename}`);
      }
    }

    console.log('\n=== VERIFICATION RESULTS ===');
    console.log(JSON.stringify(verificationResults, null, 2));

    ws.close();
  } catch (err) {
    console.error('Error:', err);
  } finally {
    chromeProc.kill();
    process.exit(0);
  }
}

run();
