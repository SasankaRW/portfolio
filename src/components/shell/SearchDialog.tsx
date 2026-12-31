'use client';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { search } from '@/lib/search';
import { hrefOf } from '@/data/items';
import { openInDesk } from '@/lib/deskLink';
import { Icon } from '@/components/ui/Icon';
import s from './shell.module.css';

const SUGGEST = ['Python', 'Android', 'Windows', 'Research', 'Live'];

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const path = usePathname();
  const results = search(q).slice(0, 7);

  useEffect(() => { input.current?.focus(); }, []);

  const go = (i: number) => { const r = results[i]; if (r) { onClose(); if (path === '/') openInDesk(`open ${r.slug}`); else router.push(hrefOf(r)); } };

  return (
    <div className={s.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }} role="dialog" aria-modal="true" aria-label="Search">
      <div className={s.box}>
        <label className={s.field}>
          <Icon name="search" />
          <input ref={input} value={q} onChange={e => { setQ(e.target.value); setSel(0); }} placeholder="Search tools, projects, papers and designs" aria-label="Search everything"
            onKeyDown={e => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel(i => Math.min(i + 1, results.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel(i => Math.max(i - 1, 0)); }
              if (e.key === 'Enter') go(sel);
            }} />
          <kbd>Esc</kbd>
        </label>
        {q.trim() && (
          <div className={s.results} role="listbox">
            {results.length ? results.map((r, i) => (
              <button key={r.slug} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => go(i)}>
                {r.image ? <Image src={r.image} alt="" width={44} height={44} /> : <span className={s.ico}><Icon name={r.icon ?? 'apps'} /></span>}
                <span><b>{r.name}</b><small>{r.kind === 'Building' ? 'Building now' : r.kind} · {r.status}</small></span>
              </button>
            )) : <p>Nothing matches “{q}”. Try a tool name, a language like Python, or “Android”.</p>}
          </div>
        )}
        <div className={s.suggest}>{SUGGEST.map(t => <button key={t} onClick={() => setQ(t)}>{t === 'Live' ? 'Live sites' : t}</button>)}</div>
      </div>
    </div>
  );
}
