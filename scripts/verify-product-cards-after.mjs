import { spawn } from 'child_process';
import fs from 'fs';

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 2000 },
  { name: 'laptop', width: 1024, height: 1800 },
  { name: 'tablet', width: 768, height: 1800 },
  { name: 'mobile', width: 390, height: 2200 }
];

async function run() {
  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9555',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,2400',
    'about:blank'
  ]);

  await new Promise((r) => setTimeout(r, 2000));

  try {
    const versionRes = await fetch('http://127.0.0.1:9555/json/version');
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
    await sendSession('DOM.enable');
    await sendSession('CSS.enable');

    const results = [];

    for (const vp of VIEWPORTS) {
      await sendSession('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.name === 'mobile'
      });

      // Navigate or reload to recalculate layout
      await sendSession('Page.navigate', { url: 'http://localhost:5173/' });
      await new Promise((r) => setTimeout(r, 2500));

      // Scroll to Product Families section
      await sendSession('Runtime.evaluate', {
        expression: `(() => {
          const h2 = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.includes('Five Families') || el.textContent.includes('Flavour'));
          if (h2) {
            h2.scrollIntoView({ behavior: 'instant', block: 'start' });
          }
        })()`
      });

      await new Promise((r) => setTimeout(r, 1000));

      // Inspect computed styles
      const evalCards = await sendSession('Runtime.evaluate', {
        expression: `(() => {
          const cards = Array.from(document.querySelectorAll('article.group'));
          const docWidth = document.documentElement.clientWidth;
          const scrollWidth = document.documentElement.scrollWidth;

          return {
            docWidth,
            scrollWidth,
            hasHorizontalOverflow: scrollWidth > docWidth,
            cards: cards.map((card, idx) => {
              const badge = card.querySelector('span.rounded-full');
              const h3 = card.querySelector('h3');
              const p = card.querySelector('p');
              const link = card.querySelector('a');

              const h3Style = h3 ? window.getComputedStyle(h3) : null;
              const pStyle = p ? window.getComputedStyle(p) : null;
              const badgeStyle = badge ? window.getComputedStyle(badge) : null;

              return {
                index: idx,
                badgeText: badge ? badge.textContent.trim() : null,
                badgeBg: badgeStyle ? badgeStyle.backgroundColor : null,
                badgeColor: badgeStyle ? badgeStyle.color : null,
                h3Text: h3 ? h3.textContent.trim() : null,
                h3Color: h3Style ? h3Style.color : null,
                h3FontFamily: h3Style ? h3Style.fontFamily : null,
                h3FontSize: h3Style ? h3Style.fontSize : null,
                h3FontWeight: h3Style ? h3Style.fontWeight : null,
                h3TextShadow: h3Style ? h3Style.textShadow : null,
                pColor: pStyle ? pStyle.color : null,
                linkHref: link ? link.getAttribute('href') : null
              };
            })
          };
        })()`,
        returnByValue: true
      });

      const data = evalCards?.result?.value;
      results.push({ viewport: vp.name, ...data });

      // Take screenshot
      const screenshot = await sendSession('Page.captureScreenshot', { format: 'png' });
      const buffer = Buffer.from(screenshot.data, 'base64');
      fs.writeFileSync(`docs/screenshots/after_product_cards_${vp.name}.png`, buffer);
      console.log(`Saved screenshot: docs/screenshots/after_product_cards_${vp.name}.png`);
    }

    console.log('\n=== VERIFICATION RESULTS (AFTER FIX) ===');
    console.log(JSON.stringify(results, null, 2));

    ws.close();
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chromeProc.kill();
  }
}

run();
