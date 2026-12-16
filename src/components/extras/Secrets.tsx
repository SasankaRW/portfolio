'use client';
import { useEffect, useRef, useState } from 'react';
import { createSecrets } from '@/lib/secrets';
import { Icon } from '@/components/ui/Icon';
import { Shape } from '@/components/ui/Shape';
import type { ShapeKind } from '@/lib/shape';
import s from './extras.module.css';

const COLORS = ['#a8c8ff', '#f8d8fe', '#b6f2c3', '#ffb000', '#ff7a66'];

/* Listens for the hidden extras and shows a small message when one is found. */
export function Secrets() {
  const [toast, setToast] = useState<{ text: string; badge: boolean; n: number } | null>(null);
  const [confetti, setConfetti] = useState(0);
  const amberKeys = useRef('');
  useEffect(() => {
    const sec = createSecrets((label, count, badge) => {
      setToast({ text: badge ? `Badge unlocked: Explorer. You found ${count} of 4 secrets` : `Secret found: ${label} (${count} of 4)`, badge, n: Date.now() });
      if (label === 'The old cheat code') setConfetti(Date.now());
    });
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea,select,[contenteditable]')) return;
      sec.key(e.key);
      amberKeys.current = (amberKeys.current + e.key).slice(-5).toLowerCase();
      if (amberKeys.current === 'amber') document.body.classList.toggle('amber');
    };
    const tap = () => sec.avatarTap(performance.now());
    const hoop = (e: Event) => sec.hoopScore((e as CustomEvent<number>).detail);
    addEventListener('keydown', key); addEventListener('lib:avatar', tap); addEventListener('lib:hoop', hoop);
    return () => { removeEventListener('keydown', key); removeEventListener('lib:avatar', tap); removeEventListener('lib:hoop', hoop); };
  }, []);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(null), 3600); return () => clearTimeout(id); }, [toast]);
  useEffect(() => { if (!confetti) return; const id = setTimeout(() => setConfetti(0), 4600); return () => clearTimeout(id); }, [confetti]);
  return (
    <>
      {toast && <div className={s.toast} role="status" key={toast.n}><Icon name={toast.badge ? 'trophy' : 'auto_awesome'} />{toast.text}</div>}
      {confetti > 0 && (
        <div className={s.conf} aria-hidden="true">
          {Array.from({ length: 42 }, (_, i) => (
            <i key={i} style={{ ['--x' as string]: `${(i * 37) % 100}vw`, ['--d' as string]: `${(i % 8) / 10}s`, ['--t' as string]: `${2.2 + (i % 5) * 0.35}s`, ['--r' as string]: `${(i % 2 ? 1 : -1) * (180 + i * 9)}deg`, ['--s' as string]: `${18 + (i * 7) % 26}px` }}>
              <Shape kind={(1 + (i % 6)) as ShapeKind} color={COLORS[i % 5]} />
            </i>
          ))}
        </div>
      )}
    </>
  );
}
