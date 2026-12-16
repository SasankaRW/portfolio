import Image from 'next/image';
import type { Item } from '@/data/items';
import { sectionOf } from '@/data/items';
import { projects, tools } from '@/data/projects';
import { PageHeader } from '@/components/ui/PageHeader';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { ActionButton } from '@/components/tools/ToolCard';
import { DemoButton } from '@/components/tools/DemoDialog';
import { QrTool } from '@/components/tools/QrTool';
import { PlayDemo } from '@/components/play/PlayDemo';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { Prose } from './Prose';
import { getSiteUrl } from '@/lib/site';
import s from './item.module.css';
import x from '@/components/sections/sections.module.css';

const SECTION: Record<string, [string, string]> = { tools: ['Tools', '/tools'], building: ['Building now', '/building'], projects: ['Projects', '/projects'], research: ['Research', '/research'], designs: ['Designs', '/designs'] };

/* Structured data for search engines: what the item is, and its questions. No ratings. */
export function itemJsonLd(item: Item, path: string) {
  const site = getSiteUrl();
  const app = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: item.name, description: item.summary, applicationCategory: item.kind === 'Tool' ? 'UtilitiesApplication' : 'Application', operatingSystem: item.platform, url: `${site}${path}`, ...(item.image ? { image: `${site}${item.image}` } : {}), ...(item.kind === 'Tool' && item.action?.href ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } : {}) };
  const faq = item.faqs?.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: item.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } : null;
  return [app, faq].filter(Boolean);
}

export function ItemPage({ item, related }: { item: Item; related: Item[] }) {
  const sec = sectionOf(item), [secLabel, secHref] = SECTION[sec];
  const long = [...projects, ...tools].find(q => q.slug === item.slug)?.longDescription;
  const media = item.slug === 'qr-generator' ? <QrTool />
    : item.playable ? <div className={s.play}><PlayDemo kind={item.playable} /><span className={s.livetag}><Icon name="sports_esports" />Live demo</span></div>
    : item.image ? <div className={s.shot}><Image src={item.image} alt={`Screenshot of ${item.name}`} fill priority sizes="(max-width: 899px) 100vw, 800px" style={{ objectFit: 'cover', objectPosition: `50% ${item.imagePos ?? '0%'}` }} /></div>
    : <div className={`${s.shot} ${s.ico}`}><span className={x.picIcon}><Icon name={item.icon ?? 'apps'} /></span></div>;
  const actions = [
    (item.slug === 'auto-typer' || item.slug === 'whatsapp-bot') && <DemoButton key="d" tool={item.slug} />,
    item.slug !== 'qr-generator' && item.action && <ActionButton key="a" item={item} />,
    item.source && item.action?.href !== item.source && <a key="s" className="btn" href={item.source} target="_blank" rel="noopener"><Icon name="code" />Source code</a>,
  ].filter(Boolean);
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: secLabel, href: secHref }, { label: item.name }]} title={item.name} lede={item.summary} />
      <div className={s.dt}>
        <div className={s.main}>
          {media}
          {item.log && <section><h3>Latest changes</h3><Ticks list={item.log} /></section>}
          {item.features.length > 0 && <section><h3>What it does</h3><Ticks list={item.features} two /></section>}
          {item.gallery && item.gallery.length > 1 && (
            <section><h3>Screens</h3><div className={s.gallery}>{item.gallery.slice(0, 6).map(g => <div key={g} className={s.thumb}><Image src={g} alt={`${item.name} screen`} fill sizes="(max-width: 899px) 50vw, 260px" style={{ objectFit: 'cover', objectPosition: 'top' }} /></div>)}</div></section>
          )}
          {long && <section><h3>About this {sec === 'tools' ? 'tool' : 'project'}</h3><Prose text={long} className={s.prose} /></section>}
          {item.faqs && item.faqs.length > 0 && <section><h3>Questions</h3><div className={s.faq}>{item.faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>}
        </div>
        <aside className={s.side}>
          <div className={s.card}>
            {actions.length ? <div className={s.acts}>{actions}</div> : <p className={s.note}>{item.slug === 'qr-generator' ? 'The tool runs right here on this page.' : item.playable ? 'Try the live demo on this page.' : 'No public link for this one yet.'}</p>}
            <dl className={s.kv}>
              <div><dt>Status</dt><dd><Chip status={item.status} /></dd></div>
              <div><dt>Runs on</dt><dd>{item.platform}</dd></div>
              {item.version && <div><dt>Version</dt><dd>{item.version}</dd></div>}
              <div><dt>Type</dt><dd>{item.kind === 'Building' ? 'Personal project' : item.kind}</dd></div>
            </dl>
            <div className={s.mw}><small>Made with</small><div className={s.tags}>{item.tech.map(t => <span key={t}>{t}</span>)}</div></div>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section className={s.more}>
          <div className={s.moreHd}><h2>More in {secLabel}</h2><a className={s.seeAll} href={secHref}>See all<Icon name="arrow_forward" /></a></div>
          <div className={x.grid}>{related.map(r => <ProjectCard key={r.slug} item={r} />)}</div>
        </section>
      )}
    </div>
  );
}

function Ticks({ list, two = false }: { list: string[]; two?: boolean }) {
  return <ul className={`${s.ticks} ${two ? s.two : ''}`}>{list.map(v => <li key={v}><Icon name="check" />{v}</li>)}</ul>;
}
