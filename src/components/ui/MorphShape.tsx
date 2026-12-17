'use client';
import { useEffect, useRef, useState } from 'react';
import { morphPath, type ShapeKind } from '@/lib/shape';
import { useFrame } from '@/lib/useFrame';

const CYCLE: ShapeKind[] = [1, 2, 3, 5, 6, 4];

/* A Material shape that slowly turns and changes into the next shape every few seconds, only while on screen. */
export function MorphShape({ kind, color, className = '' }: { kind: ShapeKind; color: string; className?: string }) {
  const svg = useRef<SVGSVGElement>(null), path = useRef<SVGPathElement>(null);
  const m = useRef({ from: kind, to: kind, i: Math.max(0, CYCLE.indexOf(kind)), t0: 0 });
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => setNear(es.some(e => e.isIntersecting)));
    io.observe(svg.current!);
    return () => io.disconnect();
  }, []);
  useFrame(now => {
    const s = m.current;
    if (!s.t0) s.t0 = now;
    if (now - s.t0 > 5000) { s.from = s.to; s.i = (s.i + 1) % CYCLE.length; s.to = CYCLE[s.i]; s.t0 = now; }
    const p = Math.min(1, (now - s.t0) / 1100), e = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
    path.current?.setAttribute('d', morphPath(s.from, s.to, e, now / 9000));
  }, near);
  return (
    <svg ref={svg} viewBox="0 0 100 100" aria-hidden="true" data-morph className={className}>
      <path ref={path} d={morphPath(kind, kind, 1)} fill={color} />
    </svg>
  );
}
