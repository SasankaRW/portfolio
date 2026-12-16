import Image from 'next/image';
import Link from 'next/link';
import type { Item } from '@/data/items';
import { hrefOf } from '@/data/items';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { ActionButton } from '@/components/tools/ToolCard';
import { DemoButton } from '@/components/tools/DemoDialog';
import s from './lists.module.css';

export function Stats({ items }: { items: { n: number; label: string; tone?: 'wip' | 'use' }[] }) {
  return <div className={s.pstats}>{items.map(i => <span key={i.label} className={i.tone ? s[i.tone] : ''}><b>{i.n}</b> {i.label}</span>)}</div>;
}

export function Ticks({ list, two = false }: { list: string[]; two?: boolean }) {
  return <ul className={`${s.ticks} ${two ? s.two : ''}`}>{list.map(v => <li key={v}><Icon name="check" />{v}</li>)}</ul>;
}

/* A wide tool row: screenshot, what it does, and its buttons. */
export function ToolRow({ item }: { item: Item }) {
  return (
    <article className={s.trow}>
      <Link href={hrefOf(item)} className={s.cover} aria-label={item.name} />
      <div className={s.pic}>{item.image && <Image src={item.image} alt="" fill sizes="300px" style={{ objectFit: 'cover', objectPosition: 'top' }} />}</div>
      <div className={s.tx}>
        <div className={s.meta}><Chip status={item.status} /><span className={s.pf}>{item.platform}{item.version ? ` · ${item.version}` : ''}</span></div>
        <b>{item.name}</b>
        <p>{item.summary}</p>
        <Ticks list={item.features} two />
      </div>
      <div className={s.acts}>
        {(item.slug === 'auto-typer' || item.slug === 'whatsapp-bot') && <DemoButton tool={item.slug} />}
        <ActionButton item={item} />
        {item.source && <a className="btn" href={item.source} target="_blank" rel="noopener"><Icon name="code" />Source code</a>}
      </div>
    </article>
  );
}

/* An in-progress project with its features and tech. */
export function BuildingCard({ item }: { item: Item }) {
  return (
    <article className={s.bc}>
      <Link href={hrefOf(item)} className={s.cover} aria-label={item.name} />
      <div className={s.bh}><span className={s.sq}><Icon name={item.icon ?? 'apps'} /></span><Chip status={item.status} /></div>
      <b>{item.name}</b>
      <p>{item.summary}</p>
      <Ticks list={item.features.slice(0, 3)} />
      <div className={s.tags}>{item.tech.map(t => <span key={t} className={s.tag}>{t}</span>)}</div>
    </article>
  );
}
