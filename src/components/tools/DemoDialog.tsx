'use client';
import { useEffect, useState } from 'react';
import { cleanText } from '@/lib/cleanText';
import { Icon } from '@/components/ui/Icon';
import s from '@/components/sections/sections.module.css';

const MESSY = '  HELLO   there,,\n\tplease   send teh\n FILE   today  ';

function TyperDemo() {
  const [raw, setRaw] = useState(MESSY);
  const [out, setOut] = useState('');
  const [target, setTarget] = useState('');
  useEffect(() => {
    if (out.length >= target.length) return;
    const id = setTimeout(() => setOut(target.slice(0, out.length + 1)), 38);
    return () => clearTimeout(id);
  }, [out, target]);
  return (
    <>
      <h2>Auto typer</h2>
      <p className={s.sub}>Paste messy text, then watch it typed cleanly into a box that blocks pasting.</p>
      <div className={s.dm2}>
        <label><small>Your copied text</small><textarea value={raw} onChange={e => setRaw(e.target.value)} spellCheck={false} /></label>
        <div><small><Icon name="lock" />A form that blocks pasting</small><div className={s.lockf} aria-live="polite">{out}<span className={s.car} /></div></div>
      </div>
      <div className={s.row}>
        <button className="btn btn-fill" onClick={() => { setOut(''); setTarget(cleanText(raw)); }}><Icon name="play_arrow" />Clean and type</button>
        <a className="btn" href="https://github.com/SasankaRW/typer/releases" target="_blank" rel="noopener"><Icon name="download" />Get it for Windows</a>
      </div>
    </>
  );
}

function SenderDemo() {
  const [to, setTo] = useState('Team chat');
  const [msg, setMsg] = useState('Practice moved to 6 pm tomorrow');
  const [wait, setWait] = useState(5);
  const [left, setLeft] = useState<number | null>(null);
  const [sent, setSent] = useState<{ text: string; time: string }[]>([]);
  useEffect(() => {
    if (left === null) return;
    if (left === 0) {
      const d = new Date();
      setSent(x => [...x, { text: msg || 'Hello', time: `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}` }]);
      setLeft(null);
      return;
    }
    const id = setTimeout(() => setLeft(l => (l ?? 1) - 1), 1000);
    return () => clearTimeout(id);
  }, [left, msg]);
  return (
    <>
      <h2>WhatsApp sender</h2>
      <p className={s.sub}>Pick a message and a time. This is a demo, so nothing is sent.</p>
      <div className={s.dm2}>
        <div className={s.wf}>
          <label><small>To</small><input value={to} onChange={e => setTo(e.target.value)} /></label>
          <label><small>Message</small><input value={msg} onChange={e => setMsg(e.target.value)} /></label>
          <label><small>Send in</small><select value={wait} onChange={e => setWait(+e.target.value)}><option value={5}>5 seconds</option><option value={10}>10 seconds</option></select></label>
          <button className="btn btn-fill" onClick={() => setLeft(wait)}><Icon name="schedule" />Schedule it</button>
        </div>
        <div className={s.phone}>
          <div className={s.phH}><b>{to || 'Someone'}</b><small>{left !== null ? `Sending in ${left} s` : sent.length ? 'online' : 'Nothing scheduled'}</small></div>
          <div className={s.phB}>{sent.map((m, i) => <div key={i} className={s.bub}>{m.text}<small>{m.time} ✓✓</small></div>)}</div>
        </div>
      </div>
      <div className={s.row}><button className="btn" disabled><Icon name="schedule" />Coming soon for Windows</button></div>
    </>
  );
}

/* "Try the demo" button that opens a small, safe demo of the tool. */
export function DemoButton({ tool, className = 'btn btn-ton' }: { tool: 'auto-typer' | 'whatsapp-bot'; className?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  return (
    <>
      <button className={className} onClick={() => setOpen(true)}><Icon name="play_arrow" />Try the demo</button>
      {open && (
        <div className={s.sheet} role="dialog" aria-modal="true" aria-label="Tool demo" onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className={s.sbox}>
            <button className={s.x} onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" /></button>
            {tool === 'auto-typer' ? <TyperDemo /> : <SenderDemo />}
          </div>
        </div>
      )}
    </>
  );
}
