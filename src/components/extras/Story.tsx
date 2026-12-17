'use client';
import { useEffect, useRef, useState } from 'react';
import { colomboNow } from '@/lib/colombo';
import { prefersReduced, useReducedMotion } from '@/lib/useReducedMotion';
import { PATH, SAMPLE_ORDERS, type PathIcon } from '@/data/now';
import s from './story.module.css';

/* My story, starting from now: what I'm working on this month, then the short path that led here. */
export function Story() {
  const [clock, setClock] = useState('Colombo');
  const [month, setMonth] = useState('');
  useEffect(() => {
    const tick = () => {
      const c = colomboNow();
      setClock(`Colombo, ${c.h}:${c.m} ${c.ampm}`);
      setMonth(new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'Asia/Colombo' }).format(new Date()));
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={s.story} id="story" aria-labelledby="story-h">
      <h2 id="story-h" className={s.title}>My story</h2>
      <div className={s.now}>
        <div className={s.head}>
          <div>
            <p className={s.when}>{month ? `Right now, ${month}` : 'Right now'}</p>
            <h3>Here’s what I’m working on</h3>
          </div>
          <div className={s.clock}><span className={s.pulse} aria-hidden="true" /><span>{clock}</span></div>
        </div>

        <article className={`${s.thread} ${s.t1}`}>
          <span className={s.k}>Day job</span>
          <h3>Software engineer at DirectFN</h3>
          <div className={s.blot} aria-hidden="true">
            {SAMPLE_ORDERS.map((o, i) => (
              <div key={o.qty} className={s.ord} style={{ ['--d' as string]: `${-2 * i}s` }}>
                <span className={`${s.side} ${o.side === 'Sell' ? s.sell : ''}`}>{o.side}</span>
                <span className={s.mono}>{o.qty}</span>
                <span className={s.track}><i /></span>
                <span className={s.st}><span className={s.s1}>New</span><span className={s.s2}>Working</span><span className={s.s3}>Filled</span></span>
              </div>
            ))}
          </div>
          <p>I develop and look after an order management system: the part of a trading platform that takes each order, checks it, sends it to the market and tracks it until it’s filled. All in Java.</p>
          <div className={s.meta}><span>Java</span><span>Order management</span><span>Since 2026</span></div>
        </article>

        <article className={`${s.thread} ${s.t2}`}>
          <span className={s.k}>Building</span>
          <h3>Argus and Helios</h3>
          <svg className={s.scene} viewBox="0 0 120 96" aria-hidden="true">
            <circle cx="60" cy="48" r="13" fill="#f8d8fe" />
            <g className={s.orb}><circle cx="60" cy="48" r="30" fill="none" stroke="rgba(248,216,254,.3)" strokeWidth="1.5" /><circle cx="90" cy="48" r="6" fill="#ffb68f" /></g>
            <g className={`${s.orb} ${s.orbB}`}><circle cx="60" cy="48" r="44" fill="none" stroke="rgba(248,216,254,.2)" strokeWidth="1.5" /><circle cx="60" cy="4" r="5" fill="#b6f2c3" /></g>
          </svg>
          <p>My home AI helper. Phone app 1.12 just added a home screen widget and a “You’re home” card.</p>
          <div className={s.meta}><span>v0.10.1</span><span>Open source</span></div>
        </article>

        <article className={`${s.thread} ${s.t3}`}>
          <span className={s.k}>Research</span>
          <h3>DeepLens</h3>
          <svg className={s.scene} viewBox="0 0 120 96" aria-hidden="true">
            <g fill="#b6f2c3">
              {CELLS.map(([x, y, d, red]) => <rect key={`${x}-${y}`} className={s.cell} style={{ animationDelay: `${d}s` }} x={x} y={y} width="14" height="14" rx="4" fill={red ? '#ffb4ab' : undefined} />)}
            </g>
            <rect className={s.scan} x="20" y="8" width="86" height="4" rx="2" fill="#e2e2e9" />
          </svg>
          <p>I presented my deepfake detection paper at ICATC 2026 on 3 December. It’s on its way to IEEE Xplore.</p>
          <div className={s.meta}><span>Presented</span><span>IEEE, coming soon</span></div>
        </article>

        <article className={`${s.thread} ${s.t4}`}>
          <span className={s.k}>On my phone</span>
          <h3>Hush, and the apps I use every day</h3>
          <svg className={s.scene} viewBox="0 0 400 96" aria-hidden="true">
            <g className={s.bell}><path d="M40 70 h40 l-6-10 v-18 a14 14 0 0 0 -28 0 v18 z" fill="#d9e3f8" /><circle cx="60" cy="78" r="5" fill="#d9e3f8" /></g>
            <path className={s.dash} d="M96 48 H170" stroke="rgba(217,227,248,.5)" strokeWidth="3" fill="none" />
            <g className={s.stack}>
              <rect x="186" y="18" width="90" height="16" rx="8" fill="#a8c8ff" />
              <rect x="186" y="40" width="90" height="16" rx="8" fill="#f8d8fe" style={{ animationDelay: '.25s' }} />
              <rect x="186" y="62" width="90" height="16" rx="8" fill="#b6f2c3" style={{ animationDelay: '.5s' }} />
            </g>
            <g fill="#d9e3f8" fontSize="13" className={s.lbl}><text x="290" y="31">Promotions</text><text x="290" y="53">News</text><text x="290" y="75">Social</text></g>
          </svg>
          <p>Hush sorts my notifications on the phone. Life Hub, Cashly and my workout app now run from a small server at home.</p>
          <div className={s.meta}><span>Android</span><span>4 apps in daily use</span></div>
        </article>

        <div className={`${s.thread} ${s.t5}`}>
          <span className={s.k}>Learning</span>
          <p><b>Plain Java with no libraries</b>, to see how things work underneath.</p>
        </div>
      </div>

      <Path />
    </section>
  );
}

/* DeepLens grid cells: x, y, delay, flagged. */
const CELLS: [number, number, number, boolean?][] = [
  [26, 10, 0], [46, 10, .4], [66, 10, .8], [86, 10, 1.2],
  [26, 30, .6], [46, 30, 1.6, true], [66, 30, .2], [86, 30, 1],
  [26, 50, 1.4], [46, 50, .3], [66, 50, .9, true], [86, 50, 1.8],
  [26, 70, .7], [46, 70, 1.1], [66, 70, .5], [86, 70, 1.5],
];

function Path() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const [seen, setSeen] = useState(false);
  const inView = seen || reduced;
  useEffect(() => {
    if (prefersReduced() || !('IntersectionObserver' in window)) return; // shown via `reduced`, or by CSS
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div className={s.path}>
      <div className={s.pathTop}><h3 id="path-h">How I got here</h3><span>Seven years, six steps</span></div>
      <div className={s.rail} aria-hidden="true"><span className={s.runner} /></div>
      <ol ref={ref} className={`${s.hops} ${inView ? s.in : ''}`} data-in={inView} aria-labelledby="path-h">
        {PATH.map((p, i) => (
          <li key={p.year} className={s.hop} style={{ ['--bg' as string]: p.bg, ['--c' as string]: p.c, ['--i' as string]: i }}>
            <PathGlyph icon={p.icon} />
            <b>{p.year}</b><h4>{p.title}</h4><p>{p.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PathGlyph({ icon }: { icon: PathIcon }) {
  const svg = (children: React.ReactNode) => <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">{children}</svg>;
  switch (icon) {
    case 'star': return svg(<path d="M24 6l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" />);
    case 'code': return svg(<path d="M17 14L7 24l10 10M31 14l10 10-10 10M27 10l-6 28" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />);
    case 'team': return svg(<><circle cx="24" cy="15" r="7" /><circle cx="11" cy="21" r="5.5" opacity=".7" /><circle cx="37" cy="21" r="5.5" opacity=".7" /><path d="M10 40a14 12 0 0 1 28 0z" /></>);
    case 'barcode': return svg(<><rect x="7" y="10" width="4" height="28" rx="2" /><rect x="14" y="10" width="2.5" height="28" rx="1.2" /><rect x="20" y="10" width="5" height="28" rx="2" /><rect x="28" y="10" width="2.5" height="28" rx="1.2" /><rect x="33" y="10" width="3" height="28" rx="1.5" /><rect x="39" y="10" width="2.5" height="28" rx="1.2" /><rect className={s.beam} x="4" y="22" width="40" height="3" rx="1.5" fill="#ffb4ab" /></>);
    case 'orders': return svg(<><rect x="6" y="9" width="36" height="8" rx="4" /><rect x="6" y="20" width="28" height="8" rx="4" opacity=".75" /><rect x="6" y="31" width="20" height="8" rx="4" opacity=".5" /></>);
    case 'orbit': return svg(<><circle cx="24" cy="24" r="7" /><g className={s.spin2}><circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity=".45" /><circle cx="40" cy="24" r="4" /></g></>);
  }
}
