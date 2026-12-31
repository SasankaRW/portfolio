/* eslint-disable */
// @ts-nocheck
// Runs the terminal desktop: windows, commands, the commit grid and the taskbar. Ported from the approved preview.
import { answer } from '@/lib/ask';
import { RESUME } from '@/data/links';
import { colomboNow } from '@/lib/colombo';
import { DESK_OPEN } from '@/lib/deskLink';
import { RUNS, esc } from './deskHtml';
import { VERBS, fromShell, toShell } from './shell';
import { CALM, makeDemos, qrSvg, wait } from './demos';

const MAIL = 'sasankarw@gmail.com',
  THEMES = ['min', 'cyan', 'arch', 'matrix', 'amber'];
const pic = (src, w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;

/** Brings the desktop to life. Returns a function that stops everything it started. */
export function initDesk(root, DATA, leave) {
  const ac_ = new AbortController(),
    timers = [],
    on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal: ac_.signal }),
    every_ = (f, ms) => {
      const i = setInterval(f, ms);
      timers.push(i);
      return i;
    };
  const DM = makeDemos(f => blip(f));
  const $ = s => root.querySelector(s);
  const SM = matchMedia('(max-width:900px)'),
    I = DATA.items,
    REL = DATA.releases;
  const SEC = { projects: ['Website', 'App', 'Hardware'], building: ['Building'], tools: ['Tool'], research: ['Research'], designs: ['Design'] };
  const SAY = {
    projects: 'Websites, apps and hardware I built.',
    building: 'What I work on after hours. Most of it I use every day.',
    tools: 'Small programs that save me time.',
    research: 'How machines get fooled, and how to catch it.',
    designs: 'Flyers, labels and screens I drew.',
  };
  const LV = v => (v == null ? -1 : v === 0 ? 0 : v < 3 ? 1 : v < 6 ? 2 : v < 11 ? 3 : 4),
    CH = ['·', ':', '+', '#', '@'];
  const inSec = s => I.filter(i => SEC[s].includes(i.kind)),
    btn = (cmd, t, c = '') => `<button class="ln ${c}" data-cmd="${esc(cmd)}">${t}</button>`;
  const TOT = DATA.total,
    ASOF = new Date(DATA.asOf + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const V = {};
  let game = null,
    cur = '';
  let Z = 20,
    WN = [];
  const top_ = () => WN.filter(w => !w.hidden).pop(),
    shut = w => {
      w.remove();
      WN = WN.filter(x => x !== w);
      nav();
      address();
    },
    nav = () => {
      const vis = top_();
      $('#tk').innerHTML = WN.slice()
        .sort((a, b) => a.dataset.k - b.dataset.k)
        .map(w => `<button data-tk="${w.dataset.f}" aria-pressed="${w === vis}">${w.dataset.f}</button>`)
        .join('');
    },
    up = w => {
      w.hidden = false;
      w.style.zIndex = ++Z;
      WN = WN.filter(x => x !== w);
      WN.push(w);
      nav();
    };
  // The address follows the top window, so Back closes it and a link can be shared.
  let quiet = 0;
  const address = push => {
    if (quiet) return;
    const h = top_()?.dataset.h || '',
      now = location.hash.slice(1);
    if (h === now) return;
    const u = location.pathname + (h ? '#' + h : '');
    push ? history.pushState(null, '', u) : history.replaceState(null, '', u);
  };
  let last = null;
  const pane = (title, html, name, page) => {
    const file = title.split('/').pop().toUpperCase().replace(/-/g, '_') + (title.includes('/') ? '.EXE' : SEC[title] ? '.DIR' : '.TXT');
    let w = WN.find(x => x.dataset.f === file);
    if (!w) {
      if (WN.length > 2) shut(WN[0]);
      w = document.createElement('section');
      w.className = 'win fl';
      w.dataset.f = file;
      w.dataset.k = ++Z;
      w.dataset.pid = 1000 + Z * 4;
      w.tabIndex = -1;
      w.setAttribute('role', 'dialog');
      w.setAttribute('aria-label', title);
      const k = WN.length;
      w.style.right = 20 + k * 34 + 'px';
      w.style.top = 92 + k * 34 + 'px';
      root.append(w);
      w.addEventListener('pointerdown', e => e.target.closest('.wb') || up(w));
      w.innerHTML = `<div class="tb"><span>${file}</span><div class="wb"><button data-w="min" title="Minimise" aria-label="Minimise"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h10"/></svg></button><button data-w="max" title="Make bigger" aria-label="Make bigger"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 3.5h9v9h-9z"/></svg></button><button data-w="x" title="Close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button></div></div><div class="ct"></div>`;
      w.querySelector('[data-w=min]').onclick = e => {
        e.stopPropagation();
        w.hidden = true;
        nav();
        address();
      };
      w.querySelector('[data-w=x]').onclick = () => shut(w);
      w.querySelector('[data-w=max]').onclick = () => w.classList.toggle('max');
      const t = w.querySelector('.tb');
      t.onpointerdown = e => {
        if (e.target.closest('button') || SM.matches || w.classList.contains('max')) return;
        const R = w.getBoundingClientRect(),
          dx = e.clientX - R.left,
          dy = e.clientY - R.top;
        t.setPointerCapture(e.pointerId);
        t.onpointermove = v => {
          w.style.right = 'auto';
          w.style.left = Math.max(-R.width + 120, Math.min(innerWidth - 80, v.clientX - dx)) + 'px';
          w.style.top = Math.max(74, Math.min(innerHeight - 60, v.clientY - dy)) + 'px';
        };
        t.onpointerup = () => (t.onpointermove = null);
      };
    }
    w.dataset.h = title.split('/').pop();
    w.querySelector('.ct').innerHTML = html + (page ? `<p class="fp"><a class="ln" href="${page}" data-go>Open the full page</a></p>` : '');
    w.querySelector('.ct').scrollTop = 0;
    up(w);
    last = w;
    address(1);
    if (SM.matches || !$('#sh0').contains(document.activeElement)) w.focus({ preventScroll: true });
  };
  // A picture for each item, or its first letter on a tile when it has none.
  const thumb = i =>
    i.image ? `<img src="${pic(i.image, 384)}" alt="" loading="lazy">` : `<span class="lt" aria-hidden="true">${esc(i.name[0])}</span>`;
  const isOn = i => /live|daily|try|download|read/i.test(i.status);
  const rows = L =>
    `<ul class="cards">${L.map(
      i =>
        `<li><button type="button" data-cmd="open ${i.slug}">${thumb(i)}<span class="cx"><b>${esc(i.name)}</b><em>${esc(i.summary)}</em><span class="tg"><span class="${isOn(i) ? 'gn' : 'am'}">${esc(i.status)}</span>${DM[i.slug] ? '<u>try it</u>' : ''}</span></span></button></li>`,
    ).join('')}</ul>`;
  // Designs are shown as pictures only. The name is still there for screen readers.
  const wall = L =>
    `<ul class="wall">${L.map(i => `<li><button type="button" data-cmd="open ${i.slug}" aria-label="${esc(i.name)}" title="${esc(i.name)}"><img src="${pic(i.image, 640)}" alt="${esc(i.name)}"></button></li>`).join('')}</ul>`;
  // A folder listing in the style of "dir". Sizes are the real size of each entry's text.
  const ext = i => (i.kind === 'Design' ? 'png' : i.kind === 'Research' && !DM[i.slug] ? 'pdf' : 'exe');
  const day = DATA.asOf.split('-').reverse().join('/');
  const listing = (where, L, dirs = []) => {
    const size = i => JSON.stringify(i).length,
      row = (mid, name) => `${SM.matches ? '' : day + '  '}${mid}  ${name}`,
      pad = n => n.toLocaleString('en').padStart(SM.matches ? 5 : 8);
    return `<pre> Volume in drive C is SAS_GRID\n Directory of C:\\${where}\n\n${[
      ...dirs.map(d => row('&lt;DIR&gt;   ', btn(d, d))),
      ...L.map(i => row(pad(size(i)), btn('open ' + i.slug, `${i.slug}.${ext(i)}`))),
    ].join(
      '\n',
    )}\n\n${pad(L.length)} File(s)  ${L.reduce((a, i) => a + size(i), 0).toLocaleString('en')} bytes${dirs.length ? `\n${pad(dirs.length)} Dir(s)` : ''}</pre>`;
  };
  V.home = () => {
    const n = WN.length;
    while (WN.length) shut(WN[0]);
    stop();
    grid();
    scrollTo({ top: 0, behavior: CALM ? 'auto' : 'smooth' });
    address();
    return n ? `SUCCESS: ${n} ${n === 1 ? 'window' : 'windows'} closed.` : 'INFO: No windows are open.';
  };
  const RD0 = () =>
    `Every character is a day. ${TOT.toLocaleString('en')} commits up to ${ASOF}. <span class="gn">▲</span> is a new version. ${btn('snake', 'Play snake on it')}`;
  const iso = (m, d) => `${DATA.grid[m].year}-${String(DATA.grid[m].month + 1).padStart(2, '0')}-${String(d + 1).padStart(2, '0')}`,
    RD = {};
  REL.forEach(r => (RD[r.date] ||= []).push(r.title));
  const grid = () => {
    const g = $('.gr');
    let h = '';
    g.setAttribute('aria-label', `My commits over the last 12 months, one character per day. ${TOT} in total.`);
    DATA.grid.forEach((r, m) => {
      h += `<div class="mr"><span>${r.label}</span>`;
      for (let d = 0; d < 31; d++) {
        const ok = d < r.days.length,
          v = r.days[d],
          l = LV(v),
          q = ok && RD[iso(m, d)];
        h += `<i class="l${ok ? l : 'x'}${q ? ' rl' : ''}" data-d="${m},${d}" style="--n:${d * 14 + m * 38}ms">${ok ? (l < 0 ? '·' : q ? '▲' : CH[l]) : ' '}</i>`;
      }
      h += `<span class="t">${r.total}</span></div>`;
    });
    g.innerHTML = h;
    $('#rd').innerHTML = RD0();
    const rd = e => {
      const i = e.target.closest('[data-d]');
      if (!i || game) return;
      const [m, d] = i.dataset.d.split(',').map(Number),
        v = DATA.grid[m].days[d];
      if (i.classList.contains('lx')) return;
      const day = new Date(iso(m, d) + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }),
        q = RD[iso(m, d)];
      $('#rd').textContent =
        (v == null
          ? `${day}. Not counted yet.`
          : `${day}. ${v === 0 ? 'No commits. I was probably outside.' : v === 1 ? '1 commit.' : v + ' commits.'}`) +
        (q ? ` Released ${q.join(', ')}.` : '');
    };
    g.onpointerover = rd;
    g.onclick = rd;
    g.onpointerleave = () => {
      if (!game) $('#rd').innerHTML = RD0();
    };
  };
  const TT = { projects: 'Projects', building: 'Building now', tools: 'Free tools', research: 'Research', designs: 'Designs' };
  for (const s in SEC)
    V[s] = () => {
      const L = inSec(s);
      pane(s, `<h2>${TT[s]}</h2><p class="lead">${SAY[s]}</p>${s === 'designs' ? wall(L) : rows(L)}`, s, '/' + s);
      return listing(s, L);
    };
  V.demos = () => {
    const L = RUNS.map(s => I.find(i => i.slug === s)).filter(Boolean);
    pane('demos', `<h2>Try a demo</h2><p class="lead">Small versions of my projects that run right here.</p>${rows(L)}`);
    return listing('*.exe', L);
  };
  // The same career list serves both the About window and the path command.
  const career = () => {
    const G = (a, b) => `<span class="g" aria-hidden="true">${a}</span><div>${b}</div>`,
      J = DATA.jobs;
    let h = '';
    J.forEach((j, i) => {
      const f = i >= J.length - 2;
      h += `<li class="${f ? 'f' : 'm'}">${G('', `<h3>${esc(j.role)}, ${esc(j.company)}</h3><small>${esc(j.dates)}</small>`)}</li>`;
    });
    return `<ol class="gl">${h}</ol><h3 class="sp">Study</h3><dl>${DATA.education.map(e => `<dt>${esc(e.title)}</dt><dd>${esc(e.detail)}</dd>`).join('')}</dl><h3 class="sp">Wins</h3><dl>${DATA.wins.map(e => `<dt>${esc(e.title)}</dt><dd>${esc(e.detail)}</dd>`).join('')}</dl>`;
  };
  V.about = () => {
    pane(
      'about',
      `<h2>About me</h2><p class="lead">I’m Sasanka, a software engineer in Sri Lanka. I started freelancing in 2022. Outside work I build my own tools, research deepfake detection, and spend a lot of time around basketball.</p><div class="acts"><button type="button" class="bt" data-cmd="contact">Say hello</button><a class="bt alt" href="${RESUME}" target="_blank" rel="noopener">Resume</a></div><h3>My path</h3>${career()}`,
      'about',
      '/about',
    );
    return `<pre>${esc('Sasanka Ravindu\nSoftware engineer, Sri Lanka\n\nFreelancing since 2022. Builds his own tools, researches\ndeepfake detection, and is probably near a basketball court.')}</pre>`;
  };
  V.path = () => {
    pane(
      'path',
      `<h2>My path</h2><p class="lead">My work as a commit history. The second line is freelance work, running alongside.</p>${career()}`,
      'path',
      '/about',
    );
    const J = DATA.jobs,
      id = t => [...t].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);
    return `<pre>${J.map((j, i) => `${i >= J.length - 2 ? '| *' : '* |'} <span class="am">${(id(j.role + j.company + j.dates) >>> 0).toString(16).padStart(8, '0').slice(0, 7)}</span> ${esc(j.role)}, ${esc(j.company)}`).join('\n')}</pre>`;
  };
  // Posts a form as JSON and says how it went.
  const sendForm = (f, url, done, failed) => {
    const o = f.querySelector('.q'),
      b = f.querySelector('.bt');
    f.onsubmit = async e => {
      e.preventDefault();
      b.disabled = true;
      o.textContent = 'Sending...';
      try {
        const r = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(f))),
        });
        if (r.ok) {
          f.reset();
          o.innerHTML = done;
        } else o.innerHTML = r.status === 429 ? '<span class="er">That’s a lot of messages.</span> Please wait ten minutes.' : failed;
      } catch {
        o.innerHTML = failed;
      }
      b.disabled = false;
    };
  };
  const guests = (text = '') => {
    pane(
      'guestbook',
      `<h2>Guestbook</h2><p class="lead">Leave one line. I read each one before it shows here.</p><form class="cf gf"><label>Your name<input name="name" required maxlength="30" autocomplete="nickname"></label><label>Your line<input name="text" required maxlength="120" value="${esc(text.slice(0, 120))}"></label><input name="website" class="hp0" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="bt">Leave it here</button><p class="q" role="status"></p></form>${
        DATA.guestbook.length
          ? `<ul class="gb">${DATA.guestbook.map(g => `<li><span class="p">${esc(g.name)}&gt;</span> ${esc(g.text)}<time>${esc(g.date)}</time></li>`).join('')}</ul>`
          : '<p class="gb0">Nobody has signed yet. You could be the first.</p>'
      }`,
    );
    sendForm(
      last.querySelector('form'),
      '/api/guestbook',
      '<b class="gn">Got it, thank you.</b> It will show up here once I’ve read it.',
      '<span class="er">That didn’t send.</span> Please try again in a little while.',
    );
    return DATA.guestbook.length
      ? `${DATA.guestbook.length} ${DATA.guestbook.length === 1 ? 'line' : 'lines'} so far. Add yours.`
      : 'Be the first to sign.';
  };
  V.guestbook = () => guests();
  V.contact = () => {
    pane(
      'contact',
      `<h2>Say hello</h2><p class="lead">Tell me what you’re working on, or ask about anything here.</p><form class="cf"><label>Your name<input name="name" required autocomplete="name"></label><label>Your email<input name="email" type="email" required autocomplete="email"></label><label>Message<textarea name="message" rows="5" required></textarea></label><input name="website" class="hp0" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="bt">Send message</button><p class="q" role="status"></p></form><dl class="mt"><dt>Email</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd><dt>LinkedIn</dt><dd><a href="https://linkedin.com/in/sasankaravindu" target="_blank" rel="noopener">sasankaravindu</a></dd><dt>GitHub</dt><dd><a href="https://github.com/SasankaRW" target="_blank" rel="noopener">SasankaRW</a></dd></dl>`,
      'contact',
    );
    sendForm(
      last.querySelector('form'),
      '/api/contact',
      '<b class="gn">Sent.</b> Thank you, I’ll reply soon.',
      '<span class="er">That didn’t send.</span> Please email me instead, the address is below.',
    );
    return 'Say hello.';
  };
  V.help = () => {
    const H = [
      ['projects', 'What I’ve built'],
      ['demos', 'Programs you can try here'],
      ['path', 'My jobs, study and wins'],
      ['contact', 'Send me a message'],
      ['guestbook', 'Leave one line for others to see'],
      ['find python', 'Search everything'],
      ['theme amber', 'Change the colours'],
      ['snake', 'A game on my commits'],
      ['qr thesasgrid.com', 'Make a QR code'],
      ['room', 'My old home page'],
      ['sleep', 'The screensaver'],
      ['tasklist', 'What’s open right now'],
      ['ping thesasgrid.com', 'Time my server, for real'],
      ['systeminfo', 'About this system'],
      ['clear', 'Clean the terminal'],
    ];
    pane(
      'help',
      `<h2>Help</h2><p class="lead">You never have to type. Tap anything, here or on the desktop.</p><dl class="hp">${H.map(([c, t]) => `<dt>${btn(c, esc(toShell(c)))}</dt><dd>${t}</dd>`).join('')}</dl><p class="lead">You can also ask in plain words, like ${btn('what do you do with java', 'what do you do with java')}. A few commands aren’t listed.</p>`,
    );
    return 'Tap one, or ask me in plain words.';
  };
  const open = q => {
    const k = q.toLowerCase().replace(/[^a-z0-9]/g, ''),
      n = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!k) return 'Open what? Try ' + btn('open argus', 'open argus');
    const i =
      I.find(x => n(x.slug) === k || n(x.name) === k) ||
      I.find(x => n(x.slug).startsWith(k) || n(x.name).startsWith(k)) ||
      I.find(x => n(x.name).includes(k));
    if (!i) return `<span class="er">The system cannot find the file ${esc(q)}.</span><br>Try ${btn('find ' + q, toShell('find ' + esc(q)))}`;
    const s = Object.keys(SEC).find(z => SEC[z].includes(i.kind)),
      L = inSec(s),
      nx = L[(L.indexOf(i) + 1) % L.length],
      a = i.image;
    const at = L.indexOf(i),
      pv = L[(at - 1 + L.length) % L.length],
      move = `<nav class="mv" aria-label="More ${TT[s]}"><button type="button" class="bt alt" data-cmd="open ${pv.slug}">← Previous</button><button type="button" class="bt alt" data-cmd="${s}">All ${TT[s].toLowerCase()}</button><button type="button" class="bt alt" data-cmd="open ${nx.slug}">Next →</button></nav>`;
    if (s === 'designs') {
      pane(`${s}/${i.slug}`, `<figure class="big1"><img src="${pic(a, 1920)}" alt="${esc(i.name)}"></figure>${move}`, s);
      return `Opening ${i.slug}.png`;
    }
    const facts = [
      ['Runs on', esc(i.platform)],
      ['Made with', i.tech.map(t => btn('find ' + t, esc(t))).join(', ')],
      ...(i.version ? [['Version', esc(i.version)]] : []),
    ];
    pane(
      `${s}/${i.slug}`,
      `<div class="ih"><h2>${esc(i.name)}</h2><span class="st1 ${isOn(i) ? 'gn' : 'am'}">${esc(i.status)}</span></div><p class="lead">${esc(i.summary)}</p>
      ${DM[i.slug] ? '<div class="demo" role="group" aria-label="Demo"></div><p class="dn">A small demo of the idea, running on this page.</p>' : ''}
      ${a ? `<figure class="pic"><img src="${pic(a, 1080)}" alt="Screenshot of ${esc(i.name)}"></figure>` : ''}
      <div class="acts">${i.href ? `<a class="bt" href="${i.href}" target="_blank" rel="noopener">${/github/.test(i.href) ? 'See the code' : 'Visit the site'}</a>` : ''}<a class="bt alt" href="${i.path}" data-go>Read the full page</a></div>
      <div class="cols"><section><h3>What it does</h3><ul class="ft">${i.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section><section><h3>Details</h3><dl>${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section></div>
      ${i.log ? `<h3>Latest changes</h3><ul class="ft">${i.log.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${move}`,
      s,
    );
    const de = last.querySelector('.demo');
    const pid = last.dataset.pid,
      up1 = `[${pid}] ${i.slug}.${ext(i)} started`;
    return de ? `${up1}<br>${DM[i.slug](de)}` : up1;
  };
  const find = q => {
    const k = q.toLowerCase().trim();
    if (!k) return 'Find what? Try ' + btn('find java', 'find java');
    const L = I.filter(i => [i.name, i.summary, i.kind, ...i.tech, ...i.features].join(' ').toLowerCase().includes(k));
    pane(
      'find',
      `<h2>${esc(q)}</h2><p class="lead">${L.length ? `${L.length} ${L.length === 1 ? 'thing uses or mentions' : 'things use or mention'} it.` : 'Nothing matches that word yet.'}</p>${rows(L)}`,
    );
    return `<pre>${L.map(i => `${btn('open ' + i.slug, `${i.slug}.${ext(i)}`)}: ${esc(i.summary)}`).join('\n') || 'No lines match.'}</pre>`;
  };
  const qr = q => {
    if (!q) return 'QR of what? Try ' + btn('qr thesasgrid.com', 'qr thesasgrid.com');
    let v;
    try {
      v = qrSvg(q);
    } catch {
      return '<span class="er">That text is too long for one code.</span>';
    }
    pane('qr', `<h2>QR code</h2><p class="lead">Made in your browser. Nothing you type is sent anywhere.</p>${v}<p>${esc(q)}</p>`, 'tools');
    return 'Point a phone at it.';
  };

  const TH = THEMES,
    theme = t => {
      if (!TH.includes(t)) return `Themes: ${TH.map(x => btn('theme ' + x, x)).join(' ')}`;
      document.documentElement.dataset.t = t;
      $('#th').textContent = t;
      $('#th').parentElement.dataset.cmd = 'theme ' + TH[(TH.indexOf(t) + 1) % TH.length];
      try {
        localStorage.setItem('theme', t);
      } catch {}
      return `Theme is now ${t}.`;
    };
  let idl = 0,
    sv = 0;
  const sleep = () => {
      if (sv) return;
      const e = $('#ss'),
        p = e.firstElementChild;
      p.textContent = $('#lg').textContent;
      e.hidden = false;
      let x = 40,
        y = 60,
        a = 2.2,
        b = 1.7,
        k = 2;
      sv = 1;
      const f = () => {
        if (!sv) return;
        const w = innerWidth - p.offsetWidth,
          h = innerHeight - p.offsetHeight;
        x += a;
        y += b;
        let t = 0;
        if (x <= 0 || x >= w) {
          a = -a;
          x = Math.max(0, Math.min(w, x));
          t = 1;
        }
        if (y <= 0 || y >= h) {
          b = -b;
          y = Math.max(0, Math.min(h, y));
          t = 1;
        }
        if (t) p.style.color = `var(--${['l2', 'am', 'bl', 'gn', 'er', 'ink'][k++ % 6]})`;
        p.style.transform = `translate(${x}px,${y}px)`;
        CALM || requestAnimationFrame(f);
      };
      f();
    },
    wake = () => {
      idl = 0;
      if (sv && Date.now() - slp > 500) {
        sv = 0;
        $('#ss').hidden = true;
      }
    };
  let slp = 0;
  for (const t of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart']) on(window, t, wake, { passive: true });
  every_(() => {
    if (!document.hidden && !game && !CALM && ++idl > 100 && !sv) {
      slp = Date.now();
      sleep();
    }
  }, 1000);
  const stop = () => {
    if (game) {
      clearInterval(game.i);
      game = null;
    }
  };
  const snake = () => {
    while (WN.length) shut(WN[0]);
    stop();
    grid();
    $('.gr').scrollIntoView({ block: 'center' });
    const cell = (x, y) => $(`[data-d="${y},${x}"]`),
      ate = new Set();
    let S = [
        [4, 5],
        [3, 5],
        [2, 5],
      ],
      d = [1, 0],
      nd = d,
      sc = 0,
      gr = 0;
    root.querySelectorAll('.gr i').forEach(e => (e.style.animation = 'none'));
    $('#rd').innerHTML = `<span id="sc">0 commits eaten.</span> Arrow keys to turn, Esc to stop. <span class="pad">${[
      ['←', '-1,0'],
      ['↑', '0,-1'],
      ['↓', '0,1'],
      ['→', '1,0'],
    ]
      .map(([t, v]) => `<button data-t="${v}" aria-label="${t}">${t}</button>`)
      .join('')}</span>`;
    $('#in').blur();
    const turn = (x, y) => {
      if (x !== -d[0] || y !== -d[1]) nd = [x, y];
    };
    const draw = () => {
      root.querySelectorAll('.sn').forEach(e => e.classList.remove('sn'));
      S.forEach(p => cell(...p).classList.add('sn'));
    };
    draw();
    $('#rd').onclick = e => {
      const b = e.target.closest('[data-t]');
      b && turn(...b.dataset.t.split(',').map(Number));
    };
    game = {
      turn,
      i: setInterval(
        () => {
          d = nd;
          const h = [(S[0][0] + d[0] + 31) % 31, (S[0][1] + d[1] + 12) % 12];
          if (S.some(p => p[0] === h[0] && p[1] === h[1])) {
            stop();
            $('#rd').innerHTML = `You bit yourself after ${sc} of my commits. ${btn('snake', 'Again')} ${btn('home', 'Put them back')}`;
            return;
          }
          S.unshift(h);
          const k = h + '',
            v = DATA.grid[h[1]].days[h[0]];
          if (v && !ate.has(k)) {
            ate.add(k);
            sc += v;
            gr += v > 5 ? 2 : 1;
            const e = cell(...h);
            e.textContent = '·';
            e.className = 'l0';
            $('#sc').textContent = `${sc} commits eaten.`;
          }
          if (gr) gr--;
          else S.pop();
          draw();
        },
        SM.matches ? 170 : 125,
      ),
    };
    return 'Eat the busy days. Don’t bite yourself.';
  };
  const wipe = async () => {
    const o = $('.dash'),
      w = document.createTreeWalker(o, 4, n => (n.parentElement.closest('#sh0') ? 2 : 1)),
      N = [];
    while (w.nextNode()) if (w.currentNode.data.trim()) N.push(w.currentNode);
    const D0 = N.map(n => n.data);
    if (CALM) return 'Nice try. I keep backups now.';
    for (let s = 0; s < 14; s++) {
      N.forEach(n => (n.data = [...n.data].map(c => (c.trim() && Math.random() < 0.24 ? ' ' : c)).join('')));
      await wait(70);
    }
    await wait(700);
    N.forEach((n, i) => (n.data = D0[i]));
    return 'Nice try. I keep backups now.';
  };
  const ALIAS = {
    play: 'demos',
    demo: 'demos',
    programs: 'demos',
    work: 'projects',
    cv: 'path',
    resume: 'path',
    email: 'contact',
    hi: 'contact',
    hello: 'contact',
    cls: 'clear',
    cat: 'open',
    cd: 'open',
    grep: 'find',
    search: 'find',
    game: 'snake',
    '?': 'help',
    exit: 'home',
    '..': 'home',
    '~': 'home',
  };
  let dir = '';
  const pr = () => 'C:\\' + dir + '>';
  const run = async s => {
    let [c, ...r] = s.trim().split(/\s+/);
    const q = r.join(' ');
    c = (c || '').toLowerCase();
    const plain = /^(who|what|where|when|why|how|do|does|did|are|is|can|could|will|tell|hi|hello|hey)$/.test(c) && r.length;
    if (plain) c = '?ask';
    if (c === 'rm') return wipe();
    if (c === 'dir') {
      const d = q || dir;
      if (!d) return listing('', [], Object.keys(SEC));
      return SEC[d] ? listing(d, inSec(d)) : '<span class="er">File Not Found</span>';
    }
    if (c === 'cd') {
      if (!q || q === '\\') dir = '';
      else if (SEC[q]) dir = q;
      else return '<span class="er">The system cannot find the path specified.</span>';
      $('#pr').textContent = pr();
      return '';
    }
    if (c === 'tree')
      return `<pre>Folder PATH listing for volume SAS_GRID\nC:.\n${Object.keys(SEC)
        .map((d, k, A) => {
          const end = k === A.length - 1,
            L = inSec(d);
          return `${end ? '└' : '├'}───${btn(d, d)}\n${L.map((i, m) => `${end ? ' ' : '│'}   ${m === L.length - 1 ? '└' : '├'}───${btn('open ' + i.slug, i.slug)}`).join('\n')}`;
        })
        .join('\n')}</pre>`;
    if (c === 'tasklist')
      return `<pre>Image Name                 PID  Status\n========================= ===== =========\n${[['terminal.exe', 1000, 'Running'], ...WN.map(w => [w.dataset.f.toLowerCase(), w.dataset.pid, w.hidden ? 'Minimised' : 'Running'])].map(([a, b, d]) => `${esc(a).slice(0, 25).padEnd(25)} ${String(b).padStart(5)} ${d}`).join('\n')}</pre>`;
    if (c === 'kill') {
      const w = WN.find(x => x.dataset.h === q || x.dataset.h.startsWith(q));
      if (!w) return `<span class="er">ERROR: The process "${esc(q)}.exe" not found.</span>`;
      const id = w.dataset.pid;
      shut(w);
      return `SUCCESS: The process "${esc(q)}.exe" with PID ${id} has been terminated.`;
    }
    if (c === 'ver') return 'SAS.GRID.OS [Version 4.0.0]';
    if (c === 'hostname') return 'SAS-GRID';
    if (c === 'echo') return q ? esc(q) : 'ECHO is on.';
    if (c === 'ipconfig') return 'I don’t look up your address. It’s none of my business.';
    if (c === 'git') return '<span class="er">git: only the log is public.</span> Try ' + btn('path', 'git log --graph');
    if (c === 'usage') return `The syntax of the command is incorrect. Try ${btn('help', 'help')}`;
    if (c === 'systeminfo') {
      const up = Math.round(performance.now() / 1000);
      return `<pre>${[
        ['Host Name', 'SAS-GRID'],
        ['OS Name', 'SAS.GRID.OS 4.0.0'],
        ['Registered Owner', 'Sasanka Ravindu'],
        ['Time Zone', 'Asia/Colombo'],
        ['Programs', `${RUNS.length} you can run`],
        ['Commits', `${TOT.toLocaleString('en')} in 12 months`],
        ['Your screen', `${innerWidth} x ${innerHeight}`],
        ['Up time', `${Math.floor(up / 60)} min ${up % 60} s`],
      ]
        .map(([a, b]) => `${(a + ':').padEnd(19)}${b}`)
        .join('\n')}</pre>`;
    }
    if (c === 'ping') {
      const host = (q || '').toLowerCase().replace(/^https?:\/\/|\/$/g, '');
      if (!/^(www\.)?thesasgrid\.com$|^localhost$|^sas-grid$/.test(host))
        return `<span class="er">Ping request could not find host ${esc(host || '""')}.</span> I can only reach ${btn('ping thesasgrid.com', 'thesasgrid.com')}.`;
      const T = [];
      put(`Pinging ${esc(host)}:`);
      for (let k = 0; k < 4 && !ac_.signal.aborted; k++) {
        const t = performance.now();
        try {
          await fetch('/robots.txt?ping=' + Date.now(), { method: 'HEAD', cache: 'no-store' });
          T.push(Math.max(1, Math.round(performance.now() - t)));
          put(`Reply from ${esc(host)}: time=${T[T.length - 1]}ms`).className = 'tight';
        } catch {
          put('Request timed out.').className = 'tight';
        }
        await wait(350);
      }
      return `Packets: Sent = 4, Received = ${T.length}, Lost = ${4 - T.length}${T.length ? `<br>Minimum = ${Math.min(...T)}ms, Maximum = ${Math.max(...T)}ms, Average = ${Math.round(T.reduce((a, b) => a + b, 0) / T.length)}ms` : ''}`;
    }
    if (c === 'pwd') return pr().slice(0, -1);
    if ((c === 'open' || c === 'run' || c === 'cat') && V[q.toLowerCase()]) c = q.toLowerCase();
    else c = ALIAS[c] || c;
    if (c === 'sign' || (c === 'guestbook' && q)) return guests(q);
    if (c === 'open') return open(q.replace(/\.(exe|txt)$/i, ''));
    if (c === 'find') return find(q);
    if (c === 'qr') return qr(q);
    if (c === 'theme') return theme(q);
    if (c === 'snake') return snake();
    if (V[c]) return V[c]() || '';
    if (c === 'sleep') {
      slp = Date.now();
      sleep();
      return 'Hibernating...';
    }
    if (c === 'run') return q ? open(q) : V.demos();
    if (c === 'room') {
      leave('/room');
      return 'Opening my old home page...';
    }
    if (c === 'surprise') {
      const s = RUNS[(Math.random() * RUNS.length) | 0];
      return open(s);
    }
    if (c === 'whoami') return 'sas-grid\\visitor<br>To see who I am, try ' + btn('about', 'type about.txt');
    if (c === 'sudo')
      return /hire/.test(q) ? (V.contact(), 'Permission granted.') : 'You didn’t say the magic word. It starts with h and ends with ire.';
    if (c === 'coffee') return "<pre>    ( (\n     ) )\n  ........\n  |      |]\n  \\      /\n   `----'</pre>Here’s your Java.";
    if (c === 'date' || c === 'time')
      return new Date().toLocaleString('en-GB', { timeZone: 'Asia/Colombo', dateStyle: 'full', timeStyle: 'short' }) + ' in Colombo.';
    if (I.some(i => i.slug.startsWith(c) && c.length > 2)) return open(c);
    if (r.length) {
      const a = answer(s);
      if (a.actions.length || /sri lanka/i.test(a.text))
        return (
          esc(a.text) +
          ' ' +
          a.actions
            .map(x =>
              x.external
                ? `<a href="${x.href}" target="_blank" rel="noopener">${esc(x.label)}</a>`
                : `<a class="ln" href="${x.href}" data-go>${esc(x.label)}</a>`,
            )
            .join(' ')
        );
    }
    const W = [...VERBS, ...Object.keys(V), 'snake'],
      g = W.map(w => [dist(w, c), w]).sort((a, b) => a[0] - b[0])[0];
    return `<span class="er">'${esc(s.trim().split(/\s+/)[0])}' is not recognized as an internal or external command, operable program or batch file.</span><br>${g[0] < 3 ? 'Did you mean ' + btn(g[1], g[1]) + '?' : 'Try ' + btn('help', 'help') + ', or ask me in plain words.'}`;
  };
  const dist = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
    return d[a.length][b.length];
  };
  const log = $('#log'),
    put = h => {
      const e = document.createElement('div');
      e.innerHTML = h;
      log.append(e);
      while (log.children.length > 60) log.firstChild.remove();
      $('#sh0').scrollTop = 1e6;
      return e;
    };
  let H = [],
    hp = 0,
    busy = 0;
  const go = async s => {
    if (!s.trim()) return;
    H.push(s);
    hp = H.length;
    $('#in').value = '';
    gh();
    const what = fromShell(s);
    if (what.toLowerCase() === 'clear') {
      log.innerHTML = '';
      return;
    }
    put(`<span class="p">${esc(pr())}</span> ${esc(s)}`).className = 'c';
    const r = await run(what);
    if (r) {
      // Longer output arrives line by line, as it would in a real window.
      const m = /^<pre>([\s\S]*)<\/pre>$/.exec(r);
      if (!m) put(r);
      else {
        const e = put(''),
          rows = m[1].split('\n');
        for (let k = 1; k <= rows.length; k++) {
          e.innerHTML = `<pre>${rows.slice(0, k).join('\n')}</pre>`;
          $('#sh0').scrollTop = 1e6;
          if (rows.length > 3) await wait(Math.min(28, 420 / rows.length));
        }
      }
    }
    $('#sh0').scrollTop = 1e6;
  };
  on(root, 'click', async e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    const l = e.target.closest('a[data-go]');
    if (l) {
      e.preventDefault();
      return leave(l.getAttribute('href'));
    }
    const b = e.target.closest('[data-cmd]');
    if (!b) {
      if (e.target.closest('#sh0') && !getSelection().toString() && !e.target.closest('a,button')) $('#in').focus();
      return;
    }
    e.preventDefault();
    if (busy) return;
    busy = 1;
    const s = toShell(b.dataset.cmd, x => I.some(i => i.slug === x && i.kind === 'Design'));
    $('#in').value = '';
    for (const c of s) {
      $('#in').value += c;
      gh();
      await wait(Math.min(26, 380 / s.length) * (0.5 + Math.random()));
    }
    await wait(40);
    await go(s);
    busy = 0;
  });
  $('#f').onsubmit = e => {
    e.preventDefault();
    go($('#in').value);
  };
  const WL = () => [
      ...VERBS,
      ...['demos', 'about', 'path', 'contact', 'guestbook', 'room', 'snake', 'surprise'].map(x => toShell(x)),
      ...Object.keys(SEC).flatMap(x => ['start ' + x, 'cd ' + x, 'dir ' + x]),
      ...I.map(i => `start ${i.slug}.${ext(i)}`),
      ...TH.map(t => 'color ' + t),
      ...Object.keys(V),
    ],
    gh = () => {
      const v = $('#in').value,
        m = v && WL().find(w => w.startsWith(v.toLowerCase()) && w !== v);
      $('#gh').textContent = m ? v + m.slice(v.length) : '';
      return m;
    };
  $('#in').oninput = gh;
  $('#in').onkeydown = e => {
    if (e.key === 'Tab' && !e.shiftKey && gh()) {
      e.preventDefault();
      $('#in').value = $('#gh').textContent;
      gh();
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      hp = Math.max(0, Math.min(H.length, hp + (e.key === 'ArrowUp' ? -1 : 1)));
      $('#in').value = H[hp] || '';
      gh();
    }
  };
  on(window, 'keydown', e => {
    const K = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === '/' || e.target.closest?.('.demo, header, [aria-modal]')) return;
    if (game && K) {
      e.preventDefault();
      game.turn(...K);
    } else if (game && e.key === 'Escape') go('taskkill /f /im *');
    else if (e.key === 'Escape' && top_()) shut(top_());
    else if (
      e.key.length === 1 &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      e.key !== ' ' &&
      e.key !== '/' &&
      !/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(document.activeElement.tagName)
    )
      $('#in').focus();
  });
  const tick = () => {
    const c = colomboNow();
    $('#ck').textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Colombo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).format(new Date());
    $('#st').textContent = c.status + '.';
  };
  const ago = d => {
    const n = Math.round((Date.now() - new Date(d + 'T12:00:00+05:30')) / 864e5);
    return n < 1
      ? 'today'
      : n < 2
        ? 'yesterday'
        : n < 14
          ? n + ' days ago'
          : n < 60
            ? Math.round(n / 7) + ' weeks ago'
            : n < 365
              ? Math.round(n / 30) + ' months ago'
              : n < 730
                ? 'a year ago'
                : Math.round(n / 365) + ' years ago';
  };
  root.querySelectorAll('#rel time').forEach(t => (t.textContent = ago(t.dateTime)));
  $('#tk').onclick = e => {
    const w = WN.find(x => x.dataset.f === e.target.dataset.tk);
    if (!w) return;
    if (w === top_()) {
      w.hidden = true;
      nav();
      address();
    } else {
      up(w);
      address(1);
      w.focus({ preventScroll: true });
    }
  };
  tick();
  every_(tick, 1000);
  const FP = I.filter(i => i.image && SEC.projects.includes(i.kind));
  let fi = 0,
    mi = 0;
  const feed = () => {
    $('#feed').innerHTML = [0, 1]
      .map(k => {
        const i = FP[(fi + k) % FP.length];
        return `<button data-cmd="open ${i.slug}" class="fd"><img src="${pic(i.image, 640)}" alt="" loading="lazy"><b>${esc(i.name)}${DM[i.slug] ? ' <u>try it</u>' : ''}</b><em>${esc(i.summary)}</em><span>${i.tech
          .slice(0, 3)
          .map(t => `<i>${esc(t)}</i>`)
          .join('')}</span></button>`;
      })
      .join('');
  };
  const MB = [
      ...DATA.jobs.slice(0, 4).map(j => ['EXPERIENCE', j.role, j.company, j.dates]),
      ...DATA.education.map(e => ['EDUCATION', e.title, e.detail, '']),
      ...DATA.wins.map(e => ['ACHIEVEMENT', e.title, e.detail, '']),
    ],
    mem = () => {
      const [k, a, b, d] = MB[mi];
      $('#mem').innerHTML =
        `<p class="am">${k}</p><p><b>${esc(a)}</b><br><span>${esc(b)}</span>${d ? `<br><span class="gn">${esc(d)}</span>` : ''}</p>`;
    };
  feed();
  mem();
  const mv = k => {
    mi = (mi + k + MB.length) % MB.length;
    mem();
  };
  $('#mp').onclick = () => mv(-1);
  $('#mx').onclick = () => mv(1);
  if (!CALM) {
    every_(() => {
      if (document.hidden || $('#feed').matches(':hover,:focus-within')) return;
      fi = (fi + 1) % FP.length;
      feed();
    }, 9000);
    every_(() => {
      if (document.hidden || $('#mem').parentElement.matches(':hover,:focus-within')) return;
      mv(1);
    }, 7000);
  }
  let snd = 0,
    audio;
  $('#sn').onclick = () => {
    snd ^= 1;
    $('#sn').textContent = 'sound: ' + (snd ? 'on' : 'off');
    $('#sn').setAttribute('aria-pressed', !!snd);
    blip(660);
  };
  const blip = f => {
    if (!snd) return;
    audio ||= new AudioContext();
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.type = 'square';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.03, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.06);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + 0.07);
  };
  on(root, 'click', e => e.target.closest('button,a') && blip(440));
  $('#in').addEventListener('input', () => blip(880));

  (async () => {
    let t = 'min',
      bt = 0;
    try {
      t = localStorage.getItem('theme') || t;
      bt = localStorage.getItem('booted');
    } catch {}
    theme(TH.includes(t) ? t : 'min');
    grid();
    nav();
    if (!bt && !CALM && !location.hash) {
      const b = $('#boot');
      b.hidden = false;
      let sk = 0;
      b.onclick = () => (sk = 1);
      on(window, 'keydown', () => (sk = 1), { once: true });
      for (const l of [
        'BOOTING SAS.GRID.OS v4.0.0 ...',
        'Loading personality.dll ...',
        `Loading ${I.length} things from projects.exe ...`,
        'STATUS: OK',
      ]) {
        b.firstElementChild.insertAdjacentHTML('beforeend', `<p>${l}</p>`);
        if (!sk) await wait(280);
      }
      if (!sk) await wait(250);
      b.hidden = true;
    }
    try {
      localStorage.setItem('booted', 1);
    } catch {}
    if (ac_.signal.aborted) return;
    put('SAS.GRID.OS [Version 4.0.0]<br>(c) 2026 Sasanka Ravindu. All rights reserved.');
    put('New here? Tap a button below, or ask me something in plain words.');
    const from = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      quiet = 1;
      if (!h) while (WN.length) shut(WN[0]);
      else {
        const w = WN.find(x => x.dataset.h === h);
        if (w) up(w);
        else if (V[h] && h !== 'home') V[h]();
        else if (I.some(i => i.slug === h)) open(h);
      }
      quiet = 0;
    };
    on(window, 'popstate', from);
    on(window, DESK_OPEN, e => go(toShell(e.detail)));
    if (location.hash) from();
    else if (!SM.matches) $('#in').focus({ preventScroll: true });
  })();

  return () => {
    ac_.abort();
    timers.forEach(clearInterval);
    stop();
    sv = 0;
  };
}
