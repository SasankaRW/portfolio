'use client';
import { useRef } from 'react';
import { useFrame } from '@/lib/useFrame';
import { Shape } from '@/components/ui/Shape';
import type { ShapeKind } from '@/lib/shape';
import s from './home.module.css';

const SHAPES: [ShapeKind, string, string, number][] = [
  [1, 'var(--acc)', s.a1, 18], [2, 'var(--onter)', s.a2, -26], [3, 'var(--onok)', s.a3, 34], [5, 'var(--peach)', s.a4, -14], [0, 'var(--sun)', s.a5, 40],
];

/* Five colourful Material shapes that turn slowly and drift towards the cursor. */
export function ShapeCluster() {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const m = useRef({ x: -1, y: -1, on: false });
  useFrame(() => {
    if (!m.current.on) {
      m.current.on = true;
      addEventListener('pointermove', e => { m.current.x = e.clientX / innerWidth - 0.5; m.current.y = e.clientY / innerHeight - 0.5; }, { passive: true });
    }
    refs.current.forEach((el, i) => {
      if (!el) return;
      const d = SHAPES[i][3];
      el.style.transform = `translate(${(m.current.x * d).toFixed(1)}px,${(m.current.y * d).toFixed(1)}px)`;
    });
  }, true);
  return (
    <div className={s.art} aria-hidden="true">
      {SHAPES.map(([k, c, cls], i) => <span key={i} className={cls} ref={el => { refs.current[i] = el; }}><Shape kind={k} color={c} /></span>)}
    </div>
  );
}
