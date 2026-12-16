'use client';
import { useEffect, useRef, useState } from 'react';
import { colomboNow, type ColomboTime } from '@/lib/colombo';
import { morphPath, type ShapeKind } from '@/lib/shape';
import { useFrame } from '@/lib/useFrame';
import { Icon } from '@/components/ui/Icon';
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import s from './home.module.css';

const CYCLE: ShapeKind[] = [1, 2, 3, 5, 6, 4];

/* The purple card: shape-changing avatar, live Colombo time, facts and links. */
export function ProfileCard() {
  const [t, setT] = useState<ColomboTime | null>(null);
  const path = useRef<SVGPathElement>(null);
  const morph = useRef({ from: 1 as ShapeKind, to: 1 as ShapeKind, i: 0, t0: 0 });

  useEffect(() => { const tick = () => setT(colomboNow()); const first = setTimeout(tick, 0), id = setInterval(tick, 20000); return () => { clearTimeout(first); clearInterval(id); }; }, []);

  const next = (now: number) => { const m = morph.current; m.from = m.to; m.i = (m.i + 1) % CYCLE.length; m.to = CYCLE[m.i]; m.t0 = now; };
  useFrame(now => {
    const m = morph.current;
    if (now - m.t0 > 7000) next(now);
    const p = Math.min(1, (now - m.t0) / 900), e = p >= 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(9 * p);
    path.current?.setAttribute('d', morphPath(m.from, m.to, e, now / 30000));
  }, true);

  return (
    <div className={`${s.tile} ${s.prof}`}>
      <div className={s.pfTop}>
        <button className={s.av} aria-label="Change my shape" onClick={() => { next(performance.now()); dispatchEvent(new CustomEvent('lib:avatar')); }}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path ref={path} d={morphPath(1, 1, 1)} fill="var(--onter)" /></svg><b>SR</b>
        </button>
        <div><b>Sasanka Ravindu</b><span>Software Engineer, DirectFN</span></div>
      </div>
      <div className={s.pfTime}>
        <small className={s.liveDot}><i />Colombo, Sri Lanka</small>
        <b className={s.clk}>{t ? <>{t.h}<span className={s.col}>:</span>{t.m}<em>{t.ampm}</em></> : '--:--'}</b>
        <span>{t?.status ?? ' '}</span>
      </div>
      <dl className={s.dl}>
        <div><dt>Based in</dt><dd>Sri Lanka</dd></div>
        <div><dt>Focus</dt><dd>Java, web, tools</dd></div>
        <div><dt>Studied</dt><dd>BSc IT, Moratuwa</dd></div>
        <div><dt>Open to</dt><dd>Good ideas</dd></div>
      </dl>
      <div className={s.pfLinks}>
        <a href={LINKEDIN} target="_blank" rel="noopener"><Icon name="person" />LinkedIn<Icon name="open_in_new" className={s.sm} /></a>
        <a href={GITHUB} target="_blank" rel="noopener"><Icon name="code" />GitHub<Icon name="open_in_new" className={s.sm} /></a>
        <a href={RESUME} target="_blank" rel="noopener"><Icon name="description" />Resume<Icon name="open_in_new" className={s.sm} /></a>
      </div>
    </div>
  );
}
