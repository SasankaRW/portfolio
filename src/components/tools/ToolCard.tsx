import Image from 'next/image';
import Link from 'next/link';
import type { Item } from '@/data/items';
import { hrefOf } from '@/data/items';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { DemoButton } from './DemoDialog';
import s from '@/components/sections/sections.module.css';

/* The action button for an item: a link, or a disabled "Coming soon". */
export function ActionButton({ item, fill = true }: { item: Item; fill?: boolean }) {
  const a = item.action;
  if (!a) return null;
  if (!a.href) return <button className="btn" disabled><Icon name={a.icon} />{a.label}</button>;
  const ext = a.href.startsWith('http') || a.href.endsWith('.pdf');
  return ext
    ? <a className={`btn ${fill ? 'btn-fill' : ''}`} href={a.href} target="_blank" rel="noopener"><Icon name={a.icon} />{a.label}</a>
    : <Link className={`btn ${fill ? 'btn-fill' : ''}`} href={a.href}><Icon name={a.icon} />{a.label}</Link>;
}

/* A tool shown side by side: screenshot, what it is, demo and download. */
export function ToolCard({ item }: { item: Item }) {
  return (
    <article className={s.hz}>
      <Link href={hrefOf(item)} className={s.cover} aria-label={item.name} />
      <div className={s.hzPic}>{item.image && <Image src={item.image} alt="" fill sizes="240px" style={{ objectFit: 'cover', objectPosition: 'top' }} />}</div>
      <div className={s.hzTx}>
        <div className={s.meta}><Chip status={item.status} /><span className={s.pf}>{item.platform}{item.version ? ` · ${item.version}` : ''}</span></div>
        <b>{item.name}</b>
        <p>{item.summary}</p>
        <div className={s.acts}>
          {(item.slug === 'auto-typer' || item.slug === 'whatsapp-bot') && <DemoButton tool={item.slug} />}
          <ActionButton item={item} />
        </div>
      </div>
    </article>
  );
}
