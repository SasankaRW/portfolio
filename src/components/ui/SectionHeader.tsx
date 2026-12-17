import Link from 'next/link';
import type { ShapeKind } from '@/lib/shape';
import { MorphShape } from './MorphShape';
import { Icon } from './Icon';
import s from './ui.module.css';

export function SectionHeader({ no, title, lede, seeAll, shape, color }: { no: string; title: string; lede?: string; seeAll?: { href: string; count: number }; shape: ShapeKind; color: string }) {
  return (
    <div className={s.hd}>
      <MorphShape kind={shape} color={color} className={s.hs} />
      <span className={s.no}>{no}</span>
      <h2 className={s.arrive} style={{ ['--ul' as string]: color }}>{title.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<span data-w style={{ ['--w' as string]: i }}>{w}</span></span>)}</h2>
      {lede && <p>{lede}</p>}
      {seeAll && <Link className={s.seeAll} href={seeAll.href}>See all {seeAll.count}<Icon name="arrow_forward" /></Link>}
    </div>
  );
}
