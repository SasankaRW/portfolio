'use client';
import type { Item } from '@/data/items';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { DesignGrid } from '@/components/sections/DesignGrid';
import { FilterBar, useFilter } from './Filters';
import x from '@/components/sections/sections.module.css';

const PROJECT_FILTERS = ['All', 'Website', 'App', 'Hardware', 'Playable'];
const DESIGN_FILTERS = ['All', 'Flyers', 'Labels', 'UI'];

export function ProjectBrowser({ items }: { items: Item[] }) {
  const [f, setF] = useFilter(PROJECT_FILTERS);
  const list = items.filter(i => f === 'All' || (f === 'Playable' ? !!i.playable : i.kind === f));
  return (
    <>
      <FilterBar options={PROJECT_FILTERS} value={f} onChange={setF} labels={{ All: `All ${items.length}`, Website: 'Websites', App: 'Apps', Playable: 'Try live' }} />
      <div className={x.grid}>{list.map(i => <ProjectCard key={i.slug} item={i} />)}</div>
    </>
  );
}

export function DesignBrowser({ items }: { items: Item[] }) {
  const [f, setF] = useFilter(DESIGN_FILTERS);
  return (
    <>
      <FilterBar options={DESIGN_FILTERS} value={f} onChange={setF} labels={{ All: `All ${items.length}` }} />
      <DesignGrid key={f} items={items.filter(i => f === 'All' || i.category === f)} />
    </>
  );
}
