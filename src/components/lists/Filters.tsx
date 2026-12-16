'use client';
import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import s from './lists.module.css';

/* Filter buttons that remember the choice in the address (?filter=), so a filtered list can be shared. */
export function useFilter(options: string[]) {
  const [f, setF] = useState(options[0]);
  useEffect(() => {
    const v = new URLSearchParams(location.search).get('filter');
    if (!v || !options.includes(v)) return;
    const id = setTimeout(() => setF(v), 0);
    return () => clearTimeout(id);
  }, [options]);
  const choose = (v: string) => {
    setF(v);
    const u = new URL(location.href);
    if (v === options[0]) u.searchParams.delete('filter'); else u.searchParams.set('filter', v);
    history.replaceState(null, '', u);
  };
  return [f, choose] as const;
}

export function FilterBar({ options, value, onChange, labels = {} }: { options: string[]; value: string; onChange: (v: string) => void; labels?: Record<string, string> }) {
  return (
    <div className={s.flt} role="group" aria-label="Filter">
      {options.map(o => <button key={o} aria-pressed={o === value} onClick={() => onChange(o)}>{o === 'Playable' && <Icon name="sports_esports" />}{labels[o] ?? o}</button>)}
    </div>
  );
}
