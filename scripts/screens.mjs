// Screenshots every page at desktop and phone size, checks for console errors and sideways scrolling,
// and checks that nothing animates when the visitor prefers reduced motion.
// Starts its own server (port 3100) and headless Chrome (port 9377), and stops both.
// Usage: npm run build && node scripts/screens.mjs   (images go to screens-out/)
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = process.env.SCREENS_DIR || 'screens-out';
const PAGES = ['/', '/tools', '/tools/qr-generator', '/tools/auto-typer', '/building', '/building/argus', '/research', '/projects', '/projects/sentinel-resq', '/projects/island-safaris', '/designs', '/about', '/contact'];
const wait = ms => new Promise(r => setTimeout(r, ms));
const kill = p => { try { if (process.platform === 'win32') execSync(`taskkill /PID ${p.pid} /T /F`, { stdio: 'ignore' }); else p.kill(); } catch {} };
fs.mkdirSync(OUT, { recursive: true });

const server = spawn('npx', ['next', 'start', '-p', '3100'], { shell: true, stdio: 'ignore', env: { ...process.env, RESEND_API_KEY: process.env.RESEND_API_KEY || 're_local_build_placeholder' } });
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9377', '--hide-scrollbars', `--user-data-dir=${process.cwd()}/${OUT}/.chrome`, 'about:blank']);
let problems = 0;
try {
  for (let i = 0; i < 60; i++) { await wait(500); try { if ((await fetch('http://localhost:3100/')).ok) break; } catch {} }
  let tab; for (let i = 0; i < 40 && !tab; i++) { await wait(250); try { tab = (await (await fetch('http://127.0.0.1:9377/json')).json()).find(t => t.type === 'page'); } catch {} }
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => (ws.onopen = r));
  let id = 0; const pending = {}, errors = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) pending[d.id]?.(d.result ?? d.error); if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description?.slice(0, 200)); if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value).join(' ').slice(0, 200)); };
  const cdp = (method, params = {}) => new Promise(r => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const ev = async e => (await cdp('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result?.value;
  await cdp('Runtime.enable'); await cdp('Page.enable');
  for (const [name, w, h, mobile] of [['desktop', 1440, 900, false], ['phone', 390, 844, true]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    for (const p of PAGES) {
      errors.length = 0;
      await cdp('Page.navigate', { url: 'http://localhost:3100' + p }); await wait(2200);
      const sw = await ev('document.documentElement.scrollWidth');
      fs.writeFileSync(`${OUT}/${name}${p.replace(/\//g, '_') || '_home'}.png`, Buffer.from((await cdp('Page.captureScreenshot')).data, 'base64'));
      const bad = sw > w || errors.length > 0;
      if (bad) problems++;
      console.log(bad ? 'BAD' : 'ok ', name, p, `width ${sw}`, errors.length ? JSON.stringify(errors) : '');
    }
  }
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const p of ['/', '/building', '/projects/sentinel-resq']) {
    await cdp('Page.navigate', { url: 'http://localhost:3100' + p }); await wait(2200);
    const running = await ev("document.getAnimations().filter(a => a.playState === 'running').length");
    const hidden = await ev("[...document.querySelectorAll('main *')].filter(e => !e.hasAttribute('data-hover-label') && getComputedStyle(e).opacity === '0' && e.getBoundingClientRect().height > 20).length");
    const bad = running > 0 || hidden > 0; if (bad) problems++;
    console.log(bad ? 'BAD' : 'ok ', 'reduced motion', p, `running animations ${running}, hidden blocks ${hidden}`);
  }
  await cdp('Browser.close').catch(() => {});
} finally { kill(chrome); kill(server); }
console.log(problems ? `${problems} problem(s)` : 'all screens ok');
process.exit(problems ? 1 : 0);
