import Link from 'next/link';
import type { Item } from '@/data/items';
import { hrefOf } from '@/data/items';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { CanvasDemo } from '@/components/play/CanvasDemo';
import { GITHUB } from '@/data/links';
import s from '@/components/sections/sections.module.css';

/* Argus gets the big purple card with its live orbit of plugins. */
export function ArgusCard({ item }: { item: Item }) {
  return (
    <article className={s.big}>
      <Link href={hrefOf(item)} className={s.cover} aria-label={item.name} />
      <CanvasDemo kind="orbit" className={s.orb} />
      <div className={s.bigTx}>
        <div className={s.meta}><span className={s.chipDark}>In progress</span><span className={s.chipDark}>{item.version}</span>{item.source && <span className={s.chipDark}>Open source</span>}</div>
        <b>{item.name}</b>
        <p>{item.summary}</p>
        <div className={s.log}><small>Latest changes</small><ul>{item.log?.map(l => <li key={l}>{l}</li>)}</ul></div>
        {item.source && <div className={s.acts}><a className={s.lightBtn} href={item.source} target="_blank" rel="noopener"><Icon name="code" />Source code</a></div>}
      </div>
    </article>
  );
}

export function MiniCard({ item }: { item: Item }) {
  return (
    <article className={s.mini}>
      <Link href={hrefOf(item)} className={s.cover} aria-label={item.name} />
      <span className={`${s.sq} ${item.status === 'In progress' ? s.sqWip : s.sqUse}`}><Icon name={item.icon ?? 'apps'} /></span>
      <div><Chip status={item.status} /><b>{item.name}</b><p>{item.summary.split('.')[0]}.</p></div>
    </article>
  );
}

export function FollowCard() {
  return (
    <a className={s.follow} href={GITHUB} target="_blank" rel="noopener">
      <span><b>Follow along</b>New tools and releases land on GitHub first.</span>
      <Icon name="arrow_forward" />
    </a>
  );
}
