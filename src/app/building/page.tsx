import { pageMeta } from '@/lib/meta';
import { bySlug, ofKind } from '@/data/items';
import { PageHeader } from '@/components/ui/PageHeader';
import { ArgusCard } from '@/components/building/BuildingCards';
import { BuildingCard, Stats } from '@/components/lists/Lists';
import s from '@/components/lists/lists.module.css';

export const metadata = pageMeta('Building now', 'What Sasanka Wakkumbura is building in his own time: Argus, Hush, Life Hub and more.', '/building');

export default function BuildingPage() {
  const list = ofKind('Building'), count = (st: string) => list.filter(i => i.status === st).length;
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'Building now' }]} title="Building now" lede="What I’m making in my own time. Most of it is already part of my day.">
        <Stats items={[{ n: count('In progress'), label: 'in progress', tone: 'wip' }, { n: count('In daily use'), label: 'in daily use', tone: 'use' }, { n: count('Learning'), label: 'for learning' }]} />
      </PageHeader>
      <div className={s.one}><ArgusCard item={bySlug('argus')!} /></div>
      <div className={s.bcards}>{list.filter(i => i.slug !== 'argus').map(i => <BuildingCard key={i.slug} item={i} />)}</div>
    </div>
  );
}
