'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Item } from '@/data/items';
import { Icon } from '@/components/ui/Icon';
import s from './sections.module.css';

/* An even grid of designs; clicking one opens it large with previous and next. */
export function DesignGrid({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen(i => (i! + 1) % items.length);
      if (e.key === 'ArrowLeft') setOpen(i => (i! + items.length - 1) % items.length);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open, items.length]);
  const x = open !== null ? items[open] : null;
  return (
    <>
      <div className={s.dgrid} data-stagger>
        {items.map((d, i) => (
          <button key={d.slug} id={d.slug} className={s.dcard} onClick={() => setOpen(i)} aria-label={`Open ${d.name}`}>
            {d.image && <Image src={d.image} alt="" fill sizes="(max-width: 899px) 50vw, 20vw" style={{ objectFit: 'cover' }} />}
            <span data-hover-label>{d.name}</span>
          </button>
        ))}
      </div>
      {x && (
        <div className={s.sheet} role="dialog" aria-modal="true" aria-label={x.name} onClick={e => { if (e.target === e.currentTarget) setOpen(null); }}>
          <div className={s.sbox}>
            <button className={s.x} onClick={() => setOpen(null)} aria-label="Close"><Icon name="close" /></button>
            <div className={s.lbImg}>{x.image && <Image src={x.image} alt={x.name} fill sizes="90vw" style={{ objectFit: 'contain' }} />}</div>
            <div className={s.lbf}>
              <div><b>{x.name}</b><small>{x.category} · {x.tech.join(', ')}</small></div>
              <div className={s.row}>
                <button className="btn" aria-label="Previous" onClick={() => setOpen((open! + items.length - 1) % items.length)}><Icon name="arrow_back" /></button>
                <button className="btn" aria-label="Next" onClick={() => setOpen((open! + 1) % items.length)}><Icon name="arrow_forward" /></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
