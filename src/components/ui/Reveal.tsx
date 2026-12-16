'use client';
import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '@/lib/useReducedMotion';
import s from './ui.module.css';

/* Fades its content up when 8% of it is on screen; children with data-stagger rise one after another. */
export function Reveal({ as: Tag = 'section', className = '', children, id }: { as?: 'section' | 'div'; className?: string; children: React.ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) return; // CSS already shows everything under reduced motion
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setIn(true); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} id={id} className={`${s.rv} ${inView ? `${s.in} is-in` : ''} ${className}`}>{children}</Tag>;
}
