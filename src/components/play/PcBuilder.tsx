'use client';
import { useState } from 'react';
import s from './play.module.css';

const PARTS = ['Processor', 'Graphics card', 'Memory', 'Storage'];

/* Add the parts to put a PC together: the idea behind OmniwareWeb's PC builder. */
export function PcBuilder() {
  const [on, setOn] = useState([false, false, false, false]);
  const done = on.every(Boolean);
  const cls = (i: number) => `${s.part} ${on[i] ? s.in : ''}`;
  return (
    <div className={`${s.pcb} ${done ? s.done : ''}`}>
      <svg viewBox="0 0 120 130" aria-hidden="true">
        <rect x="10" y="5" width="100" height="120" rx="12" fill="#0b0b0e" stroke="#4a4a56" strokeWidth="3" />
        <g className={cls(0)}><rect x="22" y="18" width="62" height="66" rx="5" fill="#244777" /><rect x="42" y="34" width="22" height="22" rx="3" fill="#a8c8ff" /></g>
        <g className={cls(1)}><rect x="20" y="62" width="80" height="17" rx="5" fill="#573e5c" />
          <g className={s.fan} style={{ transformOrigin: '40px 70.5px' }}><circle cx="40" cy="70.5" r="6" fill="#f8d8fe" /><rect x="39" y="65" width="2" height="11" fill="#573e5c" /></g>
          <g className={s.fan} style={{ transformOrigin: '62px 70.5px' }}><circle cx="62" cy="70.5" r="6" fill="#f8d8fe" /><rect x="61" y="65" width="2" height="11" fill="#573e5c" /></g></g>
        <g className={cls(2)}><rect x="70" y="24" width="4" height="30" rx="2" fill="#b6f2c3" /><rect x="77" y="24" width="4" height="30" rx="2" fill="#b6f2c3" /></g>
        <g className={cls(3)}><rect x="22" y="94" width="34" height="20" rx="4" fill="#34405a" /><rect x="62" y="94" width="36" height="8" rx="3" fill="#f5bf48" /></g>
      </svg>
      <div className={s.parts}>
        {PARTS.map((p, i) => <button key={p} aria-pressed={on[i]} onClick={() => setOn(o => o.map((v, j) => (j === i ? !v : v)))}>{p}<span>{on[i] ? 'Added' : 'Add'}</span></button>)}
        {done && <p className={s.doneText}>Ready to build. This is the idea behind OmniwareWeb’s PC builder.</p>}
      </div>
    </div>
  );
}
