'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { answer, type Answer } from '@/lib/ask';
import { Icon } from '@/components/ui/Icon';
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import s from './home.module.css';

export interface LiveItem { text: string; href: string }
const CHIPS = ['Do you know Java?', 'What are you building?', 'Any hardware work?', 'How do I hire you?'];

/* Under the room: the question box, ways to reach me and the quick facts. */
export function HelloStrip({ live }: { live: LiveItem[] }) {
  const [li, setLi] = useState(0);
  const [q, setQ] = useState('');
  const [asked, setAsked] = useState<{ q: string; a: Answer } | null>(null);
  useEffect(() => {
    const id = setInterval(() => setLi(i => (i + 1) % live.length), 4200);
    return () => clearInterval(id);
  }, [live.length]);
  const ask = (text: string) => { if (text.trim()) setAsked({ q: text, a: answer(text) }); };
  const cur = live[li];

  return (
    <div className={`${s.tile} ${s.hello}`}>
      <div className={s.helloAsk}>
        <Link key={li} href={cur.href} className={s.live}><i /><span className={s.liveText}>{cur.text}</span><Icon name="arrow_forward" /></Link>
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
      <div className={s.helloSide}>
        <div className={s.row}>
          <Link className="btn btn-fill" href="/contact"><Icon name="forum" />Say hello</Link>
          <a className="btn btn-ton" href={RESUME} target="_blank" rel="noopener"><Icon name="description" />Resume</a>
          <a className="btn btn-ton" href={GITHUB} target="_blank" rel="noopener"><Icon name="code" />GitHub</a>
          <a className="btn btn-ton" href={LINKEDIN} target="_blank" rel="noopener"><Icon name="person" />LinkedIn</a>
        </div>
        <dl className={s.facts}>
          <div><dt>Focus</dt><dd>Java, web, tools</dd></div>
          <div><dt>Open to</dt><dd>Good ideas</dd></div>
        </dl>
      </div>
    </div>
  );
}
