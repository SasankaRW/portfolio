/* eslint-disable */
// @ts-nocheck
// Small working versions of the projects. Each one fills the element it is given and returns a line for the terminal.
import QRCode from 'qrcode';
import { esc } from './deskHtml';

export const CALM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches;
export const wait = ms => new Promise(r => setTimeout(r, CALM ? 0 : ms));
export function qrSvg(text) {
  const m = QRCode.create(text, { errorCorrectionLevel: 'M' }).modules,
    n = m.size;
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m.get(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path d="${d}"/></svg>`;
}
const every = (el, ms, f) => {
    const i = setInterval(() => {
      if (!el.isConnected) return clearInterval(i);
      if (!document.hidden && !el.closest('.fl')?.hidden) f();
    }, ms);
  },
  rint = n => (Math.random() * n) | 0,
  bar = (p, n = 16) => `<i class="l2">${'#'.repeat(Math.round(p * n))}</i><i class="l0">${'-'.repeat(n - Math.round(p * n))}</i>`;
export function makeDemos(blip) {
  const DM = {};
  DM.hush = el => {
    const N = [
        ['PickMe', '50% off rides until midnight', 'Promotions'],
        ['News 1st', 'Heavy rain expected in Kandy', 'News'],
        ['Instagram', 'nimal_ liked your story', 'Social'],
        ['Daraz', 'Your wishlist is on sale', 'Promotions'],
        ['BBC', 'Three things to know today', 'News'],
        ['Mum', 'Did you eat?', 'Kept'],
        ['Facebook', 'You have 14 memories today', 'Social'],
        ['Alarm', '07:00, gym', 'Kept'],
        ['Uber Eats', 'Hungry? Free delivery now', 'Promotions'],
        ['LinkedIn', 'You appeared in 6 searches', 'Social'],
        ['Ada Derana', 'Fuel prices from tonight', 'News'],
        ['WhatsApp', 'Kasun: court at 6?', 'Kept'],
      ],
      B = { Promotions: 0, News: 0, Social: 0 },
      K = [];
    let i = 0;
    el.innerHTML = `<div class="hu"><div><h4>Coming in</h4><div class="nw" aria-live="off"></div><button class="b go">Send one</button></div><div><h4>What you see</h4><ul class="kp"></ul><ul class="bn"></ul></div></div>`;
    const nw = el.querySelector('.nw'),
      draw = () => {
        el.querySelector('.kp').innerHTML =
          K.slice(-3)
            .reverse()
            .map(k => `<li><b>${k[0]}</b> ${k[1]}</li>`)
            .join('') || '<li>Nothing important yet.</li>';
        el.querySelector('.bn').innerHTML = Object.keys(B)
          .map(k => `<li><span>${k}</span><b>${B[k]}</b> held quietly</li>`)
          .join('');
      };
    const one = () => {
      const n = N[i++ % N.length];
      nw.innerHTML = `<p class="nt"><b>${n[0]}</b><br>${n[1]}</p><p class="${n[2] === 'Kept' ? 'gn' : 'am'}">${n[2] === 'Kept' ? 'Calls, messages and alarms always get through' : 'Sorted into ' + n[2]}</p>`;
      n[2] === 'Kept' ? K.push(n) : B[n[2]]++;
      draw();
    };
    one();
    el.querySelector('.go').onclick = one;
    CALM || every(el, 2200, one);
    return 'Notifications are being sorted. Send one yourself.';
  };
  DM.argus = el => {
    const J = [
      ['Summarise today’s notes', 'local model', 0.05],
      ['Scan the home network', 'local model', 0.035],
      ['Fix a failing test', 'Claude', 0.03],
      ['Delete old logs', 'asks first', 0.09],
      ['Back up photos', 'local model', 0.04],
    ].map(([n, w, s]) => ({ n, w, s, p: 0, st: 'waiting' }));
    let c = 0;
    el.innerHTML = '<ul class="jb"></ul><p class="nt2"></p>';
    const u = el.querySelector('ul'),
      t = el.querySelector('.nt2');
    const draw = () => {
      const f = document.activeElement?.dataset?.j;
      u.innerHTML = J.map(
        (j, i) =>
          `<li><b>${j.n}</b><span>${j.w}</span><code>[${bar(j.p)}]</code>${j.st === 'ask' ? `<span class="yn"><button class="b" data-j="y${i}">Approve</button><button class="b" data-j="n${i}">No</button></span>` : `<span class="${j.st === 'done' ? 'gn' : /fail|stopped/.test(j.st) ? 'er' : 'am'}">${j.st}</span>`}</li>`,
      ).join('');
      f && u.querySelector(`[data-j=${f}]`)?.focus();
    };
    const step = () => {
      const j = J.find(j => !/done|stopped/.test(j.st));
      if (!j) {
        if (++c > 12) {
          c = 0;
          J.forEach(j => {
            j.p = 0;
            j.st = 'waiting';
            j.f = 0;
          });
        }
        t.textContent = 'All jobs finished. Starting again soon.';
        draw();
        return;
      }
      const ask = J[3];
      if (j.w === 'asks first' && !j.ok) {
        if (j.st !== 'ask') {
          j.st = 'ask';
          draw();
        }
        t.textContent = 'Argus waits. It never deletes anything without a yes.';
        const k = J[4];
        if (k.p < 1) {
          k.p = Math.min(1, k.p + k.s);
          k.st = k.p >= 1 ? 'done' : 'running';
          u.lastChild.querySelector('code').innerHTML = `[${bar(k.p)}]`;
          u.lastChild.lastChild.textContent = k.st;
        }
        return;
      }
      if (j.n[0] === 'S' && j.n[1] === 'c' && j.p > 0.6 && !j.f) {
        j.f = 1;
        j.st = 'failed, retrying from 60%';
        j.h = 7;
        draw();
      }
      if (j.h-- > 0) return;
      t.textContent = j.w === 'Claude' ? 'This one is hard, so Argus asked Claude.' : 'Running on my own machine.';
      j.p = Math.min(1, j.p + j.s);
      j.st = j.p >= 1 ? 'done' : 'running';
      draw();
    };
    u.onclick = e => {
      const d = e.target.dataset.j;
      if (!d) return;
      const j = J[+d[1]];
      if (d[0] === 'y') {
        j.ok = 1;
        j.st = 'running';
      } else j.st = 'stopped by you';
      draw();
    };
    draw();
    every(el, 140, step);
    return 'The job queue is running. One job will ask you first.';
  };
  DM.deeplens = el => {
    const n = 56;
    let fake,
      F,
      V,
      r = 0,
      ok = 0,
      t = 0,
      ans;
    el.innerHTML = `<div class="dl"><pre class="mo" aria-hidden="true"></pre><div><h4>Mouth</h4><pre class="w1" aria-hidden="true"></pre><h4>Voice</h4><pre class="w2" aria-hidden="true"></pre></div></div><p class="q" aria-live="polite"></p><p class="yn"><button class="b" data-g="0">Real</button><button class="b" data-g="1">Fake</button><button class="b nx2" hidden>Next clip</button></p>`;
    const $q = s => el.querySelector(s),
      R = ' .:-=+*#%@';
    const nw = () => {
      fake = Math.random() < 0.5;
      ans = null;
      const e = () => {
        let v = 0;
        return Array.from({ length: n }, (_, i) => (v = Math.max(0, Math.min(1, v * 0.45 + (i % 7 < 4 ? Math.random() * 0.85 : 0)))));
      };
      F = e();
      V = fake ? e() : F.map(x => Math.max(0, Math.min(1, x * 0.9 + Math.random() * 0.12)));
      $q('.q').textContent = 'When the voice is loud, is the mouth open? Decide.';
      $q('.nx2').hidden = true;
      el.querySelectorAll('[data-g]').forEach(b => (b.hidden = false));
    };
    const w = (a, c) =>
        [3, 2, 1, 0]
          .map(y =>
            a
              .map((v, i) => {
                const h = v * 4 - y,
                  g = h >= 1 ? '#' : h > 0.4 ? ':' : ' ';
                return i === t % n ? `<i class="cu">${g === ' ' ? '|' : g}</i>` : g;
              })
              .join(''),
          )
          .join('\n'),
      draw = () => {
        const o = F[t % n],
          m = Math.round(o * 3),
          L = ['  .-""""""-.  ', ' /  o    o  \\ ', ' |    <     | '];
        const S = [
          [' |  ------  | '],
          [' |  .----.  | ', " |  '----'  | "],
          [' |  .----.  | ', ' |  |    |  | ', " |  '----'  | "],
          [' |  .----.  | ', ' |  |    |  | ', ' |  |    |  | ', " |  '----'  | "],
        ][m];
        $q('.mo').textContent = [...L, ...S, ...Array(4 - S.length).fill(' |          | ')].slice(0, 7).join('\n') + "\n  '-.____.-'  ";
        $q('.w1').innerHTML = w(F);
        $q('.w2').innerHTML = w(V);
      };
    const cor = () => {
      const a = F.reduce((x, y) => x + y) / n,
        b = V.reduce((x, y) => x + y) / n;
      let s = 0,
        p = 0,
        q = 0;
      F.forEach((x, i) => {
        s += (x - a) * (V[i] - b);
        p += (x - a) ** 2;
        q += (V[i] - b) ** 2;
      });
      return Math.max(0, Math.round((s / Math.sqrt(p * q)) * 100));
    };
    el.onclick = e => {
      const g = e.target.dataset.g;
      if (g != null && ans == null) {
        ans = +g;
        r++;
        const y = ans === +fake;
        ok += y;
        $q('.q').innerHTML =
          `<b class="${y ? 'gn' : 'er'}">${y ? 'Correct' : 'Not this time'}.</b> It was ${fake ? 'fake' : 'real'}. Mouth and voice matched ${cor()}%. You have ${ok} of ${r}.`;
        el.querySelectorAll('[data-g]').forEach(b => (b.hidden = true));
        $q('.nx2').hidden = false;
        $q('.nx2').focus();
      } else if (e.target.classList.contains('nx2')) {
        nw();
        draw();
        el.querySelector('[data-g]').focus();
      }
    };
    nw();
    draw();
    CALM ||
      every(el, 130, () => {
        t++;
        draw();
      });
    return 'Watch the mouth and the voice. Real or fake?';
  };
  DM.cashly = el => {
    const S = [
        'Purchase of LKR 2,450.00 at KEELLS SUPER on 30/12. Bal LKR 81,204.10',
        'LKR 780.00 paid to PICKME RIDES via card. Thank you.',
        'Debit alert: LKR 1,990.00 at NETFLIX.COM on 28/12',
        'You spent LKR 3,600.00 at IRON GYM on 27/12',
      ],
      C = [
        [/keells|cargills|food|super|eats|kottu/i, 'Food'],
        [/pickme|uber|fuel|bus/i, 'Travel'],
        [/netflix|spotify|steam/i, 'Fun'],
        [/gym|pharm|clinic/i, 'Health'],
      ],
      T = {};
    let i = 0;
    el.innerHTML = `<label class="lb">A bank text arrives. Change it if you like.<textarea rows="3"></textarea></label><p class="yn"><button class="b go">Log it</button><button class="b nx2">Another text</button></p><p class="q" aria-live="polite"></p><dl class="tt"></dl>`;
    const x = el.querySelector('textarea'),
      q = el.querySelector('.q');
    x.value = S[0];
    el.querySelector('.nx2').onclick = () => (x.value = S[++i % S.length]);
    el.querySelector('.go').onclick = () => {
      const m = x.value.match(/(?:LKR|Rs\.?)\s*([\d,]+(?:\.\d+)?)/i);
      if (!m) {
        q.innerHTML = '<span class="er">No amount found. Try something like “LKR 500 at Keells”.</span>';
        return;
      }
      const a = +m[1].replace(/,/g, ''),
        c = (C.find(z => z[0].test(x.value)) || [0, 'Other'])[1],
        p = (x.value.match(/(?:at|to)\s+([A-Z][\w.& ]*?)(?=\s+(?:on|via|for)\b|[.,]?\s*$|\.\s)/) || [0, ''])[1];
      T[c] = (T[c] || 0) + a;
      q.innerHTML = `<b class="gn">Logged</b> LKR ${a.toLocaleString('en')} under ${c}${p ? ', ' + esc(p) : ''}.`;
      const mx = Math.max(...Object.values(T));
      el.querySelector('.tt').innerHTML = Object.entries(T)
        .map(([k, v]) => `<dt>${k}</dt><dd><code>${bar(v / mx, 14)}</code> ${v.toLocaleString('en')}</dd>`)
        .join('');
      x.value = S[++i % S.length];
    };
    return 'Press Log it and the text becomes an expense.';
  };
  DM['auto-typer'] = el => {
    let id = 0;
    el.innerHTML = `<label class="lb">Messy copied text<textarea rows="4">Hello   there,\n\n\n  this “text” was   copied from a PDF ,\nso it has  broken\nlines  and odd    spaces .</textarea></label><p class="yn"><button class="b go">Clean and type it</button><button class="b st2" disabled>Stop</button><label>Speed <input type="range" min="1" max="10" value="6" aria-label="Typing speed"></label></p><div class="ty" aria-live="off"></div>`;
    const o = el.querySelector('.ty'),
      g = el.querySelector('.go'),
      s = el.querySelector('.st2');
    s.onclick = () => {
      id++;
      g.disabled = false;
      s.disabled = true;
    };
    g.onclick = async () => {
      const me = ++id,
        t = el
          .querySelector('textarea')
          .value.replace(/[“”]/g, '"')
          .replace(/[‘’]/g, "'")
          .replace(/\s+/g, ' ')
          .replace(/ ([,.!?;:])/g, '$1')
          .trim();
      g.disabled = true;
      s.disabled = false;
      o.textContent = '';
      for (const c of t) {
        if (me !== id || !el.isConnected) return;
        o.textContent += c;
        blip(700 + rint(300));
        await wait(130 - el.querySelector('[type=range]').value * 12);
      }
      g.disabled = false;
      s.disabled = true;
    };
    return 'Put any messy text in and let it type.';
  };
  DM['qr-generator'] = el => {
    el.innerHTML = `<label class="lb">Text or link<input value="https://thesasgrid.com"></label><div class="qb"></div>`;
    const x = el.querySelector('input'),
      d = () => {
        try {
          el.querySelector('.qb').innerHTML = qrSvg(x.value || ' ');
        } catch {
          el.querySelector('.qb').innerHTML = '<p class="er">Too long for one code.</p>';
        }
      };
    x.oninput = d;
    d();
    return 'It changes as you type.';
  };
  DM['basketball-scoreboard'] = el => {
    let S = [0, 0],
      t = 6000,
      sh = 240,
      on = 0,
      qr_ = 1;
    el.innerHTML = `<div class="sb"><div><span>HOME</span><b class="s0">00</b><p>${[1, 2, 3].map(v => `<button class="b" data-s="0,${v}" aria-label="Home plus ${v}">+${v}</button>`).join('')}</p></div><div><span class="qu">Q1</span><b class="tm">10:00.0</b><b class="sh">24</b><p><button class="b go">Start</button><button class="b rs">24</button></p></div><div><span>AWAY</span><b class="s1">00</b><p>${[1, 2, 3].map(v => `<button class="b" data-s="1,${v}" aria-label="Away plus ${v}">+${v}</button>`).join('')}</p></div></div>`;
    const q = s => el.querySelector(s),
      d = () => {
        q('.s0').textContent = String(S[0]).padStart(2, '0');
        q('.s1').textContent = String(S[1]).padStart(2, '0');
        q('.tm').textContent = `${String((t / 600) | 0).padStart(2, '0')}:${String(((t / 10) | 0) % 60).padStart(2, '0')}.${t % 10}`;
        q('.sh').textContent = sh < 50 ? (sh / 10).toFixed(1) : Math.ceil(sh / 10);
        q('.qu').textContent = 'Q' + qr_;
        q('.go').textContent = on ? 'Stop' : 'Start';
      };
    el.onclick = e => {
      const s = e.target.dataset.s;
      if (s) {
        const [a, b] = s.split(',').map(Number);
        S[a] += b;
        sh = 240;
        blip(500 + b * 120);
      } else if (e.target.matches('.go')) on ^= 1;
      else if (e.target.matches('.rs')) sh = 240;
      d();
    };
    let p = performance.now(),
      ac_ = 0;
    every(el, 50, () => {
      const n = performance.now();
      if (on) {
        ac_ += n - p;
        while (ac_ >= 100 && on) {
          ac_ -= 100;
          t--;
          sh--;
          if (sh <= 0) {
            sh = 240;
            on = 0;
            blip(180);
          }
          if (t <= 0) {
            t = 6000;
            qr_ = (qr_ % 4) + 1;
            on = 0;
            blip(180);
          }
        }
        d();
      }
      p = n;
    });
    d();
    return 'Start the clock and keep score.';
  };
  DM['sentinel-resq'] = el => {
    const W = 34,
      H = 12;
    let G, seen, P, me, auto, fd, mv;
    const nw = () => {
        G = Array.from({ length: H }, (_, y) =>
          Array.from({ length: W }, (_, x) => (x === 0 || y === 0 || x === W - 1 || y === H - 1 || Math.random() < 0.2 ? 1 : 0)),
        );
        me = [2, 2];
        G[2][2] = G[2][3] = G[3][2] = 0;
        const D = bfs(() => 0, 1),
          free = [...D.keys()].map(k => k.split(',').map(Number)).filter(c => c[0] + c[1] > 12);
        if (free.length < 40) return nw();
        P = [0, 1, 2].map(() => free.splice(rint(free.length), 1)[0]);
        seen = new Set();
        auto = !CALM;
        fd = 0;
        mv = 0;
        look();
      },
      bfs = (goal, all) => {
        const q = [me],
          from = new Map([[me + '', null]]);
        while (q.length) {
          const c = q.shift();
          if (goal(c)) {
            let k = c,
              b = null;
            while (from.get(k + '')) {
              b = k;
              k = from.get(k + '');
            }
            return b;
          }
          for (const [a, b] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]) {
            const n = [c[0] + a, c[1] + b];
            if (!G[n[1]][n[0]] && !from.has(n + '')) {
              from.set(n + '', c);
              q.push(n);
            }
          }
        }
        return all ? from : null;
      },
      look = () => {
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (Math.hypot(x - me[0], (y - me[1]) * 1.4) < 4.2) seen.add(x + ',' + y);
        P = P.filter(p => {
          if (p + '' === me + '') {
            fd++;
            blip(900);
            return false;
          }
          return true;
        });
      };
    el.innerHTML = `<pre class="rv" tabindex="0" role="application" aria-label="Rover map. Use the arrow keys to drive."></pre><p class="q" aria-live="polite"></p><p class="yn">${[
      ['←', '-1,0'],
      ['↑', '0,-1'],
      ['↓', '0,1'],
      ['→', '1,0'],
    ]
      .map(([t, v]) => `<button class="b" data-m="${v}" aria-label="Drive ${t}">${t}</button>`)
      .join('')}<button class="b au"></button></p>`;
    const q = s => el.querySelector(s),
      draw = () => {
        let h = '';
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const k = x + ',' + y;
            h +=
              me + '' === k
                ? '<i class="l4">@</i>'
                : !seen.has(k)
                  ? '<i class="l0">.</i>'
                  : P.some(p => p + '' === k)
                    ? '<i class="gn">!</i>'
                    : G[y][x]
                      ? '<i class="l1">#</i>'
                      : ' ';
          }
          h += '\n';
        }
        q('.rv').innerHTML = h;
        const r = [
          [1, 0],
          [0, -1],
          [0, 1],
        ].map(([a, b]) => {
          let n = 0,
            x = me[0] + a,
            y = me[1] + b;
          while (!G[y][x]) {
            n++;
            x += a;
            y += b;
          }
          return n;
        });
        q('.q').textContent = P.length ? `${fd} of 3 people found. Clear ahead ${r[0]}, left ${r[1]}, right ${r[2]}.` : `All 3 found in ${mv} moves.`;
        q('.au').textContent = P.length ? (auto ? 'Take control' : 'Drive itself') : 'New search';
      };
    const go_ = (a, b) => {
      if (!G[me[1] + b][me[0] + a]) {
        me = [me[0] + a, me[1] + b];
        mv++;
        look();
      }
      draw();
    };
    el.onclick = e => {
      const m = e.target.dataset.m;
      if (m && P.length) {
        auto = 0;
        go_(...m.split(',').map(Number));
      } else if (e.target.matches('.au')) {
        P.length ? (auto = !auto) : nw();
        draw();
      }
    };
    el.onkeydown = e => {
      const K = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (K && P.length) {
        e.preventDefault();
        e.stopPropagation();
        auto = 0;
        go_(...K);
      }
    };
    nw();
    draw();
    every(el, 150, () => {
      if (!auto || !P.length) return;
      const n = bfs(c => seen.has(c + '') && P.some(p => p + '' === c + '')) || bfs(c => !seen.has(c + ''));
      if (n) go_(n[0] - me[0], n[1] - me[1]);
    });
    return 'The rover is searching by itself. Take control with the arrow keys.';
  };
  DM['rfid-tracker'] = el => {
    el.classList.add('rf');
    const W = 44,
      H = 11,
      Z = [
        [2, 2, 'DOCK'],
        [16, 2, 'SHELF A'],
        [31, 2, 'SHELF B'],
        [2, 7, 'PACKING'],
        [16, 7, 'COLD'],
        [31, 7, 'OUT'],
      ],
      T = ['Pallet 12', 'Scanner 3', 'Box 88', 'Trolley 2'].map((n, i) => ({ n, z: i, x: Z[i][0] + 2, y: Z[i][1] + 2, h: [Z[i][2]], tr: [] }));
    let s = 0;
    el.innerHTML = '<pre class="rv" aria-hidden="true"></pre><p class="yn"></p><p class="q"></p>';
    const d = () => {
      const g = Array.from({ length: H }, () => Array(W).fill(' '));
      for (const [x, y, n] of Z) {
        for (let i = -1; i < 12; i++) {
          g[y - 1][x + i] = g[y + 3][x + i] = '<i class="l0">-</i>';
        }
        for (let i = 0; i < 3; i++) g[y + i][x - 1] = g[y + i][x + 11] = '<i class="l0">|</i>';
        [...n].forEach((c, i) => (g[y][x + i] = `<i class="l1">${c}</i>`));
      }
      T[s].tr.forEach(p => (g[Math.round(p[1])][Math.round(p[0])] = '<i class="l2">.</i>'));
      T.forEach((t, i) => (g[Math.round(t.y)][Math.round(t.x)] = `<i class="${i === s ? 'l4' : 'l3'}">${i === s ? '@' : 'o'}</i>`));
      el.querySelector('.rv').innerHTML = g.map(r => r.join('')).join('\n');
      el.querySelector('.q').textContent = `${T[s].n} has been: ${T[s].h.slice(-4).join(', then ')}`;
    };
    el.querySelector('.yn').innerHTML = T.map((t, i) => `<button class="b" data-i="${i}" aria-pressed="${!i}">${t.n}</button>`).join('');
    el.onclick = e => {
      const i = e.target.dataset.i;
      if (i != null) {
        s = +i;
        el.querySelectorAll('[data-i]').forEach((b, k) => b.setAttribute('aria-pressed', k === s));
        d();
      }
    };
    const mv = t => {
      t.z = (t.z + 1 + rint(5)) % 6;
      t.tx = Z[t.z][0] + 1 + rint(9);
      t.ty = Z[t.z][1] + 1 + rint(2);
    };
    d();
    CALM ||
      every(el, 90, () => {
        T.forEach(t => {
          if (t.tx == null) {
            if (Math.random() < 0.03) mv(t);
            return;
          }
          const dx = t.tx - t.x,
            dy = t.ty - t.y,
            l = Math.hypot(dx, dy);
          if (l < 0.6) {
            t.x = t.tx;
            t.y = t.ty;
            t.tx = null;
            t.h.push(Z[t.z][2]);
          } else {
            t.x += (dx / l) * 0.55;
            t.y += (dy / l) * 0.55;
            t.tr.push([t.x, t.y]);
            t.tr.length > 70 && t.tr.shift();
          }
        });
        d();
      });
    return 'Pick a tag to see where it has been.';
  };

  return DM;
}
