// Starts the built site on port 3100, checks every public URL, then stops the server it started.
// Usage: npm run build && node scripts/check-routes.mjs
import { spawn, execSync } from 'node:child_process';

const OK = ['/', '/about', '/projects', '/tools', '/tools/qr-generator', '/research', '/designs', '/contact', '/building', '/room', '/robots.txt', '/sitemap.xml',
  ...['omniware-web', 'island-safaris', 'ceylon-spice-hub', 'basketball-scoreboard', 'medinvent-connect', 'rfid-tracker', 'taskgo', 'speech-text', 'velvet-bloom', 'sentinel-resq'].map(s => `/projects/${s}`),
  ...['whatsapp-bot', 'auto-typer', 'qr-generator'].map(s => `/tools/${s}`),
  ...['argus', 'hush', 'lifehub', 'tracker', 'cashly', 'workout-tracker', 'java-practice'].map(s => `/building/${s}`)];
const MISSING = ['/projects/nope', '/building/nope', '/tools/nope'];

const env = { ...process.env, RESEND_API_KEY: process.env.RESEND_API_KEY || 're_local_build_placeholder' };
const server = spawn('npx', ['next', 'start', '-p', '3100'], { shell: true, env, stdio: 'ignore' });
const stop = () => { try { if (process.platform === 'win32') execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' }); else server.kill(); } catch {} };
const wait = ms => new Promise(r => setTimeout(r, ms));

let up = false;
for (let i = 0; i < 60 && !up; i++) { await wait(500); try { up = (await fetch('http://localhost:3100/')).ok; } catch {} }
let bad = 0;
if (!up) { console.log('server did not start'); bad++; }
else {
  for (const p of OK) { const r = await fetch('http://localhost:3100' + p, { redirect: 'manual' }); const pass = r.status === 200; if (!pass) bad++; console.log(pass ? 'ok ' : 'BAD', r.status, p); }
  for (const p of MISSING) { const r = await fetch('http://localhost:3100' + p); const pass = r.status === 404; if (!pass) bad++; console.log(pass ? 'ok ' : 'BAD', r.status, p, '(expect 404)'); }
}
stop();
console.log(bad ? `${bad} problem(s)` : 'all routes ok');
process.exit(bad ? 1 : 0);
