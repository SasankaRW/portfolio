'use client';
import { useEffect, useState } from 'react';
import s from './play.module.css';

/* Tap +1, +2 or +3 and run the clock, like the real app. */
export function Scoreboard() {
  const [score, setScore] = useState({ h: 70, a: 60 });
  const [hit, setHit] = useState<'h' | 'a' | null>(null);
  const [sec, setSec] = useState(504);
  const [run, setRun] = useState(true);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setSec(v => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [run]);
  const add = (k: 'h' | 'a', v: number) => { setScore(x => ({ ...x, [k]: x[k] + v })); setHit(null); requestAnimationFrame(() => setHit(k)); };
  const team = (k: 'h' | 'a', name: string) => (
    <div className={s.tm}>
      <span>{name}</span>
      <b className={hit === k ? s.hit : ''}>{score[k]}</b>
      <div>{[1, 2, 3].map(v => <button key={v} onClick={() => add(k, v)} aria-label={`${name} plus ${v}`}>+{v}</button>)}</div>
    </div>
  );
  return (
    <div className={s.sbd}>
      {team('h', 'Home')}
      <div className={s.mid}><b>{String(Math.floor(sec / 60)).padStart(2, '0')}:{String(sec % 60).padStart(2, '0')}</b><button onClick={() => setRun(r => !r)}>{run ? 'Pause' : 'Start'}</button><small>Tap to score</small></div>
      {team('a', 'Away')}
    </div>
  );
}
