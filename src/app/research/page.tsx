import { pageMeta } from '@/lib/meta';
import { bySlug } from '@/data/items';
import { research } from '@/data/research';
import { PageHeader } from '@/components/ui/PageHeader';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { Ticks } from '@/components/lists/Lists';
import s from '@/components/lists/lists.module.css';

export const metadata = pageMeta('Research', 'Research summaries, papers, and technical analyses.', '/research');

export default function ResearchPage() {
  const p = research[0], deep = bySlug('deeplens')!;
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'Research' }]} title="Research" lede="Papers and studies on AI security and deepfakes." />
      <article className={s.paper} id="adversarial-attacks">
        <div className={s.meta}><Chip status="Read">Literature review</Chip><span className={s.pf}>{p.year} · PDF</span></div>
        <h2>Adversarial attacks on machine learning</h2>
        <p className={s.lede}>{p.abstract}</p>
        <div className={s.pcols}>
          <div><h3>Goals</h3><Ticks list={p.goals} /></div>
          <div><h3>Method</h3><p>{p.method}</p></div>
          <div><h3>What I found</h3><p>{p.results}</p></div>
        </div>
        {p.pdfUrl && <div><a className="btn btn-fill" href={p.pdfUrl} target="_blank" rel="noopener"><Icon name="description" />Read the paper</a></div>}
      </article>
      <article className={`${s.paper} ${s.dashed}`} id="deeplens">
        <div className={s.meta}><Chip status={deep.status} /><span className={s.pf}>University of Moratuwa</span></div>
        <h2>{deep.name}</h2>
        <p className={s.lede}>{deep.summary}</p>
        <Ticks list={deep.features} />
      </article>
    </div>
  );
}
