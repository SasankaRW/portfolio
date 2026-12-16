import Link from 'next/link';
import type { ShapeKind } from '@/lib/shape';
import { Shape } from './Shape';
import { Icon } from './Icon';
import s from './ui.module.css';

export function SectionHeader({ no, title, lede, seeAll, shape, color }: { no: string; title: string; lede?: string; seeAll?: { href: string; count: number }; shape: ShapeKind; color: string }) {
  return (
    <div className={s.hd}>
      <Shape kind={shape} color={color} spin className={s.hs} />
      <span className={s.no}>{no}</span>
      <h2>{title}</h2>
      {lede && <p>{lede}</p>}
      {seeAll && <Link className={s.seeAll} href={seeAll.href}>See all {seeAll.count}<Icon name="arrow_forward" /></Link>}
    </div>
  );
}
