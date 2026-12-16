'use client';
import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@/lib/useFrame';
import { makeRover, makeRfid, makeOrbit } from './draw';

type Kind = 'rover' | 'rfid' | 'orbit';
const MAKERS = { rover: makeRover, rfid: makeRfid, orbit: makeOrbit } as const;

/* A canvas demo that only animates while it is on screen. */
export function CanvasDemo({ kind, className = '', label }: { kind: Kind; className?: string; label?: string }) {
  const cv = useRef<HTMLCanvasElement>(null), lab = useRef<HTMLElement>(null);
  const draw = useRef<((t: number, dt: number) => void) | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = cv.current!;
    draw.current = kind === 'rover' ? MAKERS.rover(el, lab.current ?? { textContent: '' }) : MAKERS[kind](el);
    draw.current?.(0, 16);
    const io = new IntersectionObserver(es => setOn(es.some(e => e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, [kind]);
  useFrame((t, dt) => draw.current?.(t, dt), on);
  return (
    <>
      <canvas ref={cv} className={className} aria-label={label} aria-hidden={label ? undefined : true} />
      {kind === 'rover' && <small ref={lab} data-rover-count>Found 0 of 5</small>}
    </>
  );
}
