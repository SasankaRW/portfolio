/* The desktop's fixed markup. Rendered on the server, so every link and heading is there before any script runs. */
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import type { DeskData, DeskItem } from './deskData';

export const RUNS = ['hush', 'argus', 'deeplens', 'basketball-scoreboard', 'sentinel-resq', 'cashly', 'rfid-tracker', 'auto-typer', 'qr-generator'];
export const esc = (s: unknown) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const BITS: Record<string, string[]> = {
  floppy: ['11111110', '10110101', '10110101', '10000001', '10111101', '10100101', '10111101', '11111111'],
  wrench: ['00001100', '00011000', '00011011', '00011111', '00111110', '01110000', '11100000', '11000000'],
  doc: ['01111100', '01000110', '01011011', '01000001', '01011101', '01000001', '01011101', '01111111'],
  mail: ['00000000', '11111111', '11000011', '10100101', '10011001', '10000001', '11111111', '00000000'],
  pen: ['00000110', '00001111', '00011110', '00111100', '01111000', '11110000', '11100000', '10000000'],
  chip: ['00100100', '01111110', '11000011', '01011010', '01011010', '11000011', '01111110', '00100100'],
  me: ['00111100', '01111110', '01000010', '01011010', '01000010', '00111100', '01111110', '11111111'],
};
export const icon = (name: string, size = 24) => {
  const d = BITS[name].flatMap((r, y) => [...r].map((c, x) => (c === '1' ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
};

const LOGO = String.raw`   _____          _____              _____ _____  _____ _____
  / ____|   /\   / ____|            / ____|  __ \|_   _|  __ \
 | (___    /  \ | (___             | |  __| |__) | | | | |  | |
  \___ \  / /\ \ \___ \            | | |_ |  _  /  | | | |  | |
  ____) |/ ____ \____) |     _     | |__| | | \ \ _| |_| |__| |
 |_____//_/    \_\_____/    (_)     \_____|_|  \_\_____|_____/`;

const win = (file: string, caption: string, body: string, cls = '') =>
  `<section class="win ${cls}" aria-label="${caption}"><div class="tb"><span>${file}</span><small>${caption}</small></div><div class="ct">${body}</div></section>`;
const runs = (i: DeskItem) => (RUNS.includes(i.slug) ? ' <u>try it</u>' : '');

export function deskHtml(d: DeskData) {
  const menu = (
    [
      ['projects', 'floppy', '--a', 'Projects'],
      ['building', 'chip', '--l2', 'Building now'],
      ['tools', 'wrench', '--am', 'Free tools'],
      ['research', 'doc', '--gn', 'Research'],
      ['designs', 'pen', '--er', 'Designs'],
      ['contact', 'mail', '--bl', 'Say hello'],
    ] as const
  )
    .map(([c, i, k, t]) => `<a href="/${c}" data-cmd="${c}" style="color:var(${k})">${icon(i)}${t}</a>`)
    .join('');
  const building = d.items.filter(i => i.kind === 'Building');
  const chips = [
    ['projects', 'My projects'],
    ['run hush', 'Try Hush'],
    ['run sentinel', 'Drive a rover'],
    ['who are you', 'Who are you?'],
    ['surprise', 'Surprise me'],
    ['guestbook', 'Sign the guestbook'],
    ['help', 'Help'],
  ]
    .map(([c, t]) => `<button type="button" data-cmd="${c}">${t}</button>`)
    .join('');
  return `
<div class="hd"><div><h1>Sasanka Ravindu</h1><p>Software engineer in Sri Lanka. I build web apps, desktop tools and things that talk to hardware.</p></div>
<div class="go3"><a class="bt" href="/projects" data-cmd="projects">See my projects</a><button class="bt alt" type="button" data-cmd="demos">Try a demo</button><a class="bt alt" href="/contact" data-cmd="contact">Say hello</a></div></div>
<div class="gd"><div class="co">
${win('USER_PROFILE', 'About me', `<div class="pr"><div class="av">${icon('me', 44)}</div><div><p><b>Sri Lanka</b></p><p class="dm">ID: SRW-2026</p><p class="so"><a href="${GITHUB}" target="_blank" rel="noopener">GitHub</a><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></p></div></div><p>I write software for a living. After hours I build my own apps, and research how to spot deepfakes.</p><a class="bt" href="${RESUME}" target="_blank" rel="noopener">${icon('floppy', 20)}Download resume</a>`)}
${win('SYSTEM_CLOCK', 'My time', '<div id="ck">--:--</div><p class="dm">Colombo, Sri Lanka</p><p id="st"></p>')}
${win(
  'RELEASE_LOG',
  'New versions',
  `<ul id="rel">${d.releases
    .slice(0, 5)
    .map(
      r =>
        `<li><button type="button" class="ln" data-cmd="open ${esc(r.item)}">${esc(r.title)}</button><time datetime="${r.date}">${r.date}</time></li>`,
    )
    .join('')}</ul>`,
  'gw',
)}
</div><div class="co">
<section class="win" aria-label="Terminal"><div class="tb"><span>TERMINAL.EXE</span><small>Type, or tap a button</small></div><div id="sh0"><pre id="lg" aria-hidden="true">${esc(LOGO)}</pre><div id="log" role="log"></div><form id="f"><label class="p" for="in" id="pr">C:\\&gt;</label><div class="iw"><div id="gh" aria-hidden="true"></div><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="ask me anything" aria-label="Type a command or a question"></div></form></div><div class="ch">${chips}</div></section>
${win('PROJECT_FEED', 'Latest work', '<div id="feed"></div>', 'gw')}
</div><div class="co">
${win('MAIN_MENU', 'Start here', `<nav id="menu" aria-label="Main menu">${menu}</nav>`)}
${win('MEMORY_BANK', 'My path', '<div id="mem"></div><div class="pg"><button type="button" id="mp" aria-label="Previous">&lt;</button><button type="button" class="ln" data-cmd="path">See it all</button><button type="button" id="mx" aria-label="Next">&gt;</button></div>', 'gw mb')}
</div></div>
<div class="gd r2"><div class="co">${win('COMMIT_GRID', 'My coding days, last 12 months', '<div class="gr" role="img"></div><p class="rd" id="rd"></p>', 'gw')}</div>
<div class="co">${win('BUILD_QUEUE', 'My own apps', `<ul id="que">${building.map(i => `<li><a href="${i.path}" data-cmd="open ${i.slug}"><b>${esc(i.name)}${runs(i)}</b><span class="${/daily/.test(i.status) ? 'gn' : 'am'}">${esc(i.status)}</span></a></li>`).join('')}</ul>`, 'gw')}</div></div>`;
}
