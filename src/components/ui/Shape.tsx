import { shapePath, type ShapeKind } from '@/lib/shape';
import s from './ui.module.css';

/* A Material shape as an SVG. `spin` turns it slowly (off under reduced motion). */
export function Shape({ kind, color, className = '', spin = false }: { kind: ShapeKind; color: string; className?: string; spin?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${spin ? s.spin : ''} ${className}`}>
      <path d={shapePath(kind)} fill={color} />
    </svg>
  );
}
