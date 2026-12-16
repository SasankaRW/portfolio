import Image from 'next/image';
import Link from 'next/link';
import type { Item } from '@/data/items';
import { hrefOf } from '@/data/items';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import s from './sections.module.css';

/* A project, tool or building card with a picture (or icon), status and one line. */
export function ProjectCard({ item }: { item: Item }) {
  return (
    <article className={`${s.card} ${item.playable ? s.playable : ''}`}>
      <Link href={hrefOf(item)} className={s.cover} aria-label={item.name} />
      <div className={s.pic}>
        {item.image
          ? <Image src={item.image} alt="" fill sizes="(max-width: 899px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: `50% ${item.imagePos ?? '0%'}` }} />
          : <span className={s.picIcon}><Icon name={item.icon ?? 'apps'} /></span>}
      </div>
      <div className={s.tx}>
        <div className={s.meta}><Chip status={item.status} /><span className={s.pf}>{item.platform}</span></div>
        <b>{item.name}</b>
        <p>{item.summary}</p>
      </div>
    </article>
  );
}
