'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { answer, type Answer } from '@/lib/ask';
import { useFrame } from '@/lib/useFrame';
import { Icon } from '@/components/ui/Icon';
import { ShapeCluster } from './ShapeCluster';
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import s from './home.module.css';

export interface LiveItem { text: string; href: string }
const CHIPS = ['Do you know Java?', 'What are you building?', 'Any hardware work?', 'How do I hire you?'];

/* The big blue tile: latest line, name, role, buttons and the question box. */
export function IntroTile({ live }: { live: LiveItem[] }) {
  const [li, setLi] = useState(0);
  const [q, setQ] = useState('');
  const [asked, setAsked] = useState<{ q: string; a: Answer } | null>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const mouse = useRef({ x: -1, y: -1 });

  useEffect(() => {
    const id = setInterval(() => setLi(i => (i + 1) % live.length), 4200);
    const mv = (e: PointerEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    addEventListener('pointermove', mv);
    return () => { clearInterval(id); removeEventListener('pointermove', mv); };
  }, [live.length]);

  /* letters near the cursor stretch and lift a little */
  useFrame(() => {
    const el = name.current;
    if (!el) return;
    const { x, y } = mouse.current;
    el.querySelectorAll<HTMLElement>('[data-l]').forEach(sp => {
      const b = sp.getBoundingClientRect();
      const d = x < 0 ? 999 : Math.hypot(x - (b.left + b.width / 2), (y - (b.top + b.height / 2)) * 1.6);
      const k = Math.exp(-(d * d) / 9000);
      sp.style.fontStretch = `${108 + 30 * k}%`;
      sp.style.translate = `0 ${(-8 * k).toFixed(1)}px`;
    });
  }, true);

  const ask = (text: string) => { if (text.trim()) setAsked({ q: text, a: answer(text) }); };
  const word = (w: string) => [...w].map((c, i) => <span key={i} data-l className={s.l}>{c}</span>);
  const cur = live[li];

  return (
    <div className={`${s.tile} ${s.intro}`}>
      <ShapeCluster />
      <Link key={li} href={cur.href} className={s.live}><i />{<span className={s.liveText}>{cur.text}</span>}<Icon name="arrow_forward" /></Link>
      <p className={s.hey}>Hi, I’m</p>
      <h1 className={s.nm} ref={name} aria-label="Sasanka Ravindu"><span className={s.w} aria-hidden="true">{word('Sasanka')}</span><span className={`${s.w} ${s.acc}`} aria-hidden="true">{word('Ravindu')}</span></h1>
      <p className={s.role}>Software engineer at <b>DirectFN</b>, building tools, apps and research in the open.</p>
      <div className={s.row}>
        <a className="btn btn-fill" href={LINKEDIN} target="_blank" rel="noopener"><Icon name="person" />Say hello</a>
        <a className="btn btn-ton" href={RESUME} target="_blank" rel="noopener"><Icon name="description" />Resume</a>
        <a className="btn btn-ton" href={GITHUB} target="_blank" rel="noopener"><Icon name="code" />GitHub</a>
      </div>
      <form className={s.ask} onSubmit={e => { e.preventDefault(); ask(q); setQ(''); }}>
        <Icon name="forum" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Ask me anything, like “Do you know Java?”" aria-label="Ask me a question" />
        <button aria-label="Ask"><Icon name="arrow_forward" /></button>
      </form>
      <div className={s.chips}>{CHIPS.map(c => <button key={c} onClick={() => ask(c)}>{c}</button>)}</div>
      {asked && (
        <div className={s.ans} aria-live="polite" key={asked.q + asked.a.text}>
          <p className={s.you}>{asked.q}</p>
          <p className={s.me}>{asked.a.text}</p>
          {asked.a.actions.length > 0 && (
            <div className={s.row}>{asked.a.actions.map(a => a.external
              ? <a key={a.label} className="btn btn-ton" href={a.href} target="_blank" rel="noopener">{a.label}</a>
              : <Link key={a.label} className="btn btn-ton" href={a.href}>{a.label}<Icon name="arrow_forward" /></Link>)}</div>
          )}
        </div>
      )}
    </div>
  );
}
