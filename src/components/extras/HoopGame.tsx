'use client';
import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@/lib/useFrame';
import { makeHoop } from './draw';
import s from './extras.module.css';

/* Pull the ball back and let go. A streak of three is a hidden secret. */
export function HoopGame({ className = '' }: { className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const draw = useRef<((t: number, dt: number) => void) | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = cv.current!;
    draw.current = makeHoop(el, (n: number) => dispatchEvent(new CustomEvent('lib:hoop', { detail: n })));
    draw.current(0, 16);
    const io = new IntersectionObserver(es => setVisible(es.some(e => e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useFrame((t, dt) => draw.current?.(t, dt), visible);
  return (
    <div className={`${s.hoop} ${className}`} id="hoop">
      <canvas ref={cv} aria-label="Basketball game: drag the ball back and release to shoot" />
      <b className={s.hl}>Shoot a hoop</b>
    </div>
  );
}
