'use client';
import { useEffect, useRef } from 'react';
import { prefersReduced } from './useReducedMotion';

/* Runs cb every animation frame while active, never when the visitor prefers reduced motion. */
export function useFrame(cb: (t: number, dt: number) => void, active: boolean) {
  const ref = useRef(cb);
  useEffect(() => { ref.current = cb; });
  useEffect(() => {
    if (!active || prefersReduced()) return;
    let id = 0, last = 0;
    const loop = (t: number) => { ref.current(t, last ? Math.min(t - last, 50) : 16); last = t; id = requestAnimationFrame(loop); };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [active]);
}
