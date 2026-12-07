// Headless-Chrome-Screenshot via DevTools-Protokoll (echte Viewport-Emulation, Scrollen, Vollseite).
// usage: node cdp-shot.mjs <url> <out.png> <width> <height> [--full] [--mobile] [--scroll=<css-selector|y>] [--eval=<js>] [--wait=<ms>]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, w = '1440', h = '900', ...flags] = process.argv.slice(2);
const opt = Object.fromEntries(flags.map((f) => { const [k, ...v] = f.replace(/^--/, '').split('='); return [k, v.length ? v.join('=') : true]; }));
const width = +w, height = +h;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), 'cdp-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  `--user-data-dir=${profile}`, '--remote-debugging-port=0', `--window-size=${Math.max(width, 500)},${Math.min(height, 2000)}`, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

let done = false;
const finish = (code) => { if (done) return; done = true; try { chrome.kill('SIGKILL'); } catch {} setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(code); }, 300); };
setTimeout(() => { console.error('TIMEOUT'); finish(1); }, 60000);

const port = await new Promise((resolve) => {
  let buf = '';
  chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//); if (m) resolve(+m[1]); });
});
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map(); const events = [];
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } else if (m.method) events.push(m.method); });
const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, (m) => resolve(m.result ?? m)); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;

await send('Page.enable');
await send('Emulation.setFocusEmulationEnabled', { enabled: true });
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: !!opt.mobile });
if (opt.mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
await send('Page.navigate', { url });
// Robust auch bei vielen parallelen Läufen: auf load (Ereignis ODER readyState), Schriften
// und zwei Animation-Frames warten – erst dann ist das Layout stabil.
for (let i = 0; i < 150 && !events.includes('Page.loadEventFired'); i++) {
  await sleep(100);
  if (i % 5 === 4 && (await evalJs('document.readyState')) === 'complete') break;
}
for (let i = 0; i < 50 && (await evalJs('document.readyState')) !== 'complete'; i++) await sleep(100);
const stabil = () => evalJs('document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))))');
await stabil();
await sleep(+(opt.wait ?? 900));
await stabil();

if (opt.full) {
  const docH = await evalJs('Math.ceil(document.documentElement.scrollHeight)');
  await send('Emulation.setDeviceMetricsOverride', { width, height: docH, deviceScaleFactor: 1, mobile: !!opt.mobile });
  await sleep(1500);
  const docH2 = await evalJs('Math.ceil(document.documentElement.scrollHeight)');
  if (docH2 !== docH) { await send('Emulation.setDeviceMetricsOverride', { width, height: docH2, deviceScaleFactor: 1, mobile: !!opt.mobile }); await sleep(800); }
  console.log('page height', docH2);
}
if (opt.scroll) {
  // Ziel berechnen, ohne sanftes Scrollen springen (html.sanft setzt scroll-behavior: smooth),
  // danach prüfen, ob die Position erreicht ist – sonst bis zu sechsmal wiederholen.
  const s = String(opt.scroll);
  const ziel = /^\d+$/.test(s)
    ? `Math.min(${s}, document.documentElement.scrollHeight - innerHeight)`
    : `(() => { const el = document.querySelector(${JSON.stringify(s)}); if (!el) return -1; const y = el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0); return Math.max(0, Math.min(Math.round(y), document.documentElement.scrollHeight - innerHeight)); })()`;
  let erreicht = false;
  for (let versuch = 0; versuch < 6 && !erreicht; versuch++) {
    const y = await evalJs(ziel);
    if (y < 0) { console.error('SCROLL-ZIEL NICHT GEFUNDEN', s); break; }
    await evalJs(`(document.documentElement.style.scrollBehavior = 'auto', window.scrollTo({ top: ${y}, behavior: 'instant' }), true)`);
    await stabil();
    await sleep(versuch === 0 ? 300 : 600);
    erreicht = Math.abs((await evalJs('window.scrollY')) - (await evalJs(ziel))) <= 2;
  }
  if (!erreicht) console.error('SCROLL-POSITION NICHT ERREICHT', s);
  await sleep(+(opt.settle ?? 1200));
  await evalJs(`(document.documentElement.style.scrollBehavior = '', true)`);
  await stabil();
}
if (opt.tab) { for (let i = 0; i < +opt.tab; i++) { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await sleep(120); } await sleep(500); }
if (opt.eval) { await evalJs(String(opt.eval)); await stabil(); await sleep(900); await stabil(); }
if (opt.info) console.log(JSON.stringify(await evalJs(String(opt.info))));
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
writeFileSync(out, Buffer.from(shot.data, 'base64'));
console.log('OK', out);
finish(0);
