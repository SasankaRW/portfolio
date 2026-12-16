import Link from 'next/link';
import { Icon } from './Icon';
import s from './ui.module.css';

export interface Crumb { label: string; href?: string }

export function PageHeader({ crumbs, title, lede, children }: { crumbs: Crumb[]; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className={s.phd}>
      <nav className={s.crumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {crumbs.map(c => (
          <span key={c.label} className={s.crumbItem}><Icon name="chevron_right" />{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</span>
        ))}
      </nav>
      <h1>{title}</h1>
      {lede && <p className={s.lede}>{lede}</p>}
      {children}
    </header>
  );
}
