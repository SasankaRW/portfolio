'use client';
import { useEffect, useRef } from 'react';
import { prefersReduced } from '@/lib/useReducedMotion';

/* Counts from 0 to n the first time it scrolls into view (writes the text directly, no re-renders). */
export function CountUp({ n }: { n: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !('IntersectionObserver' in window)) return;
    el.textContent = '0';
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const f = (t: number) => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - (1 - p) ** 3)).toLocaleString(); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  return <span ref={ref}>{n.toLocaleString()}</span>;
}
