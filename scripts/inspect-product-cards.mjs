import { spawn } from 'child_process';
import fs from 'fs';

async function run() {
  const chromeProc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--remote-debugging-port=9444',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,2400',
    'about:blank'
  ]);

  await new Promise((r) => setTimeout(r, 2000));

  try {
    const versionRes = await fetch('http://127.0.0.1:9444/json/version');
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

    // Wait for page to fully load and images to settle
    await new Promise((r) => setTimeout(r, 3000));

    // Scroll into the Product Families section
    const evalScroll = await sendSession('Runtime.evaluate', {
      expression: `(() => {
        const h2 = Array.from(document.querySelectorAll('h2')).find(el => el.textContent.includes('Five Families') || el.textContent.includes('Flavour'));
        if (h2) {
          h2.scrollIntoView({ behavior: 'instant', block: 'start' });
          return { scrolled: true, text: h2.textContent };
        }
        return { scrolled: false };
      })()`,
      returnByValue: true
    });
    console.log('Scrolled result:', evalScroll?.result?.value);

    await new Promise((r) => setTimeout(r, 1000));

    // Inspect computed styles of all cards in ProductFamilies
    const evalCards = await sendSession('Runtime.evaluate', {
      expression: `(() => {
        const cards = Array.from(document.querySelectorAll('article.group'));
        return cards.map((card, idx) => {
          const badge = card.querySelector('span.rounded-full');
          const h3 = card.querySelector('h3');
          const p = card.querySelector('p');
          const img = card.querySelector('img');
          const overlay = card.querySelector('.bg-gradient-to-t');
          const h3Parent = h3 ? h3.parentElement : null;

          const h3Style = h3 ? window.getComputedStyle(h3) : null;
          const pStyle = p ? window.getComputedStyle(p) : null;
          const overlayStyle = overlay ? window.getComputedStyle(overlay) : null;

          return {
            index: idx,
            badgeText: badge ? badge.textContent.trim() : null,
            h3Text: h3 ? h3.textContent.trim() : null,
            h3Color: h3Style ? h3Style.color : null,
            h3FontFamily: h3Style ? h3Style.fontFamily : null,
            h3FontSize: h3Style ? h3Style.fontSize : null,
            h3FontWeight: h3Style ? h3Style.fontWeight : null,
            h3TextShadow: h3Style ? h3Style.textShadow : null,
            h3ParentClasses: h3Parent ? h3Parent.className : null,
            h3ParentColor: h3Parent ? window.getComputedStyle(h3Parent).color : null,
            overlayClasses: overlay ? overlay.className : null,
            overlayBgImage: overlayStyle ? overlayStyle.backgroundImage : null
          };
        });
      })()`,
      returnByValue: true
    });

    console.log('\n=== INSPECTION OF PRODUCT CARDS (BEFORE FIX) ===');
    console.log(JSON.stringify(evalCards?.result?.value, null, 2));

    // Capture screenshot of the product cards section
    const screenshot = await sendSession('Page.captureScreenshot', { format: 'png' });
    const buffer = Buffer.from(screenshot.data, 'base64');
    fs.mkdirSync('docs/screenshots', { recursive: true });
    fs.writeFileSync('docs/screenshots/before_product_cards.png', buffer);
    console.log('\nSaved screenshot: docs/screenshots/before_product_cards.png');

    ws.close();
  } catch (err) {
    console.error('Error during inspection:', err);
  } finally {
    chromeProc.kill();
  }
}

run();
