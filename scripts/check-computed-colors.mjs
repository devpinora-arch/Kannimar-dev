import { spawn } from 'child_process';

async function run() {
  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank'
  ]);

  await new Promise((r) => setTimeout(r, 2000));

  try {
    const versionRes = await fetch('http://127.0.0.1:9222/json/version');
    const versionData = await versionRes.json();
    console.log('Connected to Chrome WebSocket:', versionData.webSocketDebuggerUrl);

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
    await new Promise((r) => setTimeout(r, 1000));

    const pages = [
      'http://localhost:5173/',
      'http://localhost:5173/products',
      'http://localhost:5173/quality',
      'http://localhost:5173/about',
      'http://localhost:5173/contact',
      'http://localhost:5173/request-sample',
    ];

    const results = [];
    for (const pageUrl of pages) {
      await sendSession('Page.navigate', { url: pageUrl });
      await new Promise((r) => setTimeout(r, 1200));
      const evalRes = await sendSession('Runtime.evaluate', {
        expression: `(() => {
          const h1 = document.querySelector('h1');
          if (!h1) return { error: 'No h1 found' };
          const cs = window.getComputedStyle(h1);
          return {
            path: window.location.pathname,
            text: h1.innerText.replace(/\\n/g, ' '),
            color: cs.color,
            fontFamily: cs.fontFamily,
            fontSize: cs.fontSize,
            textShadow: cs.textShadow
          };
        })()`,
        returnByValue: true,
      });
      results.push(evalRes.result.value);
    }

    console.log(JSON.stringify(results, null, 2));

    ws.close();
  } catch (err) {
    console.error('Error during inspection:', err);
  } finally {
    chromeProc.kill();
    process.exit(0);
  }
}

run();
