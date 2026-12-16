import Link from 'next/link';
import type { Release } from '@/lib/github';
import type { Item } from '@/data/items';
import { hrefOf } from '@/data/items';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import s from './sections.module.css';

const month = (d: string) => d.length === 4 ? d : new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const day = (d: string) => d.length === 4 ? '' : new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

/* Every release, grouped by month, newest first, then what is coming next. */
export function Releases({ releases }: { releases: Release[] }) {
  const groups: [string, Release[]][] = [];
  for (const r of releases) { const m = month(r.date); const g = groups.find(x => x[0] === m); if (g) g[1].push(r); else groups.push([m, [r]]); }
  return (
    <div className={s.rel} data-stagger>
      {groups.map(([m, list]) => (
        <div key={m} className={s.rm}>
          <h3>{m}</h3>
          <div className={s.rl}>{list.slice(0, 4).map(r => (
            <a key={r.title + r.date} className={s.ri} href={r.href} target="_blank" rel="noopener"><span className={s.rdot} /><span className={s.rt}><b>{r.title}</b>{r.note && <small>{r.note}</small>}</span><span className={s.rdt}>{day(r.date)}</span></a>
          ))}{list.length > 4 && <a className={s.more} href={`${GITHUB}/argus/releases`} target="_blank" rel="noopener">+{list.length - 4} more on GitHub</a>}</div>
        </div>
      ))}
      <div className={`${s.rm} ${s.next}`}>
        <h3>Next</h3>
        <div className={s.rl}>
          <Link className={s.ri} href="/research#deeplens"><span className={s.rdot} /><span className={s.rt}><b>DeepLens</b><small>Research in progress</small></span></Link>
          <Link className={s.ri} href="/building/hush"><span className={s.rdot} /><span className={s.rt}><b>Hush</b><small>Android, in progress</small></span></Link>
        </div>
      </div>
    </div>
  );
}

export function ResearchCards({ items }: { items: Item[] }) {
  return (
    <div className={s.rgrid} data-stagger>
      {items.map((x, i) => (
        <article key={x.slug} className={`${s.rd} ${i === 0 ? s.paper : ''}`}>
          <Link href={hrefOf(x)} className={s.cover} aria-label={x.name} />
          <span className={s.sq}><Icon name={x.icon ?? 'description'} /></span>
          <div><div className={s.meta}><Chip status={x.status} /><span className={s.pf}>{x.year ?? x.platform}</span></div><b>{x.name}</b><p>{x.summary}</p></div>
        </article>
      ))}
    </div>
  );
}

export function StackRow() {
  const groups = [['Languages', 'Java, Python, TypeScript, Kotlin, C#'], ['Web', 'React, Next.js, Node.js, Spring Boot, FastAPI'], ['Data', 'PostgreSQL, MongoDB, Firebase, Supabase'], ['Delivery', 'Docker, GitHub Actions, Vercel'], ['Design', 'Figma, Photoshop, Illustrator']];
  return (
    <section className={s.stack}><h3>Tools I work with</h3><div className={s.sg}>{groups.map(([k, v]) => <div key={k}><small>{k}</small><span>{v}</span></div>)}</div></section>
  );
}

export function ContactCard() {
  return (
    <section className={s.cta}>
      <div><h2>Got an idea, a role or a question?</h2><p>Tell me what you’re working on. I reply on LinkedIn.</p></div>
      <div className={s.links}>
        <a href={LINKEDIN} target="_blank" rel="noopener" className={s.lk}><Icon name="person" /><b>LinkedIn</b><span>sasankaravindu</span></a>
        <a href={GITHUB} target="_blank" rel="noopener" className={s.lk}><Icon name="code" /><b>GitHub</b><span>SasankaRW</span></a>
        <a href={RESUME} target="_blank" rel="noopener" className={s.lk}><Icon name="description" /><b>Resume</b><span>PDF</span></a>
      </div>
    </section>
  );
}
