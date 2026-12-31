'use client';
import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import s from './about.module.css';

/* Posts to the existing /api/contact route. Errors are shown inline, never in a pop-up. */
export function ContactForm() {
  const [data, setData] = useState({ name: '', email: '', message: '', website: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState('sending');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(String(r.status));
      setState('sent');
    } catch {
      setState('error');
    }
  };
  if (state === 'sent') return <div className={s.sent} role="status"><Icon name="check" /><div><b>Thanks, your message is on its way.</b><p>I’ll get back to you soon.</p></div></div>;
  const set = (k: keyof typeof data) => (e: { target: { value: string } }) => setData(d => ({ ...d, [k]: e.target.value }));
  return (
    <form className={s.form} onSubmit={submit}>
      <label><small>Your name</small><input required value={data.name} onChange={set('name')} autoComplete="name" /></label>
      <label><small>Email</small><input required type="email" value={data.email} onChange={set('email')} autoComplete="email" /></label>
      <label><small>Message</small><textarea required rows={6} value={data.message} onChange={set('message')} /></label>
      {/* Hidden from people. Only bots fill it in. */}
      <input name="website" value={data.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
      {state === 'error' && <p className={s.err} role="alert">Something went wrong sending your message. Please try again, or message me on LinkedIn.</p>}
      <button className="btn btn-fill" type="submit" disabled={state === 'sending'}><Icon name="send" />{state === 'sending' ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
