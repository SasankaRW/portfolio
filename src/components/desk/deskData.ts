/* Everything the terminal desktop shows, gathered on the server from the same data the other pages use. */
import { items, type Item } from '@/data/items';
import { jobs, wins, education } from '@/data/path';
import type { Contributions, Release } from '@/lib/github';

export interface DeskItem extends Pick<Item, 'slug' | 'name' | 'kind' | 'status' | 'platform' | 'summary' | 'features' | 'tech' | 'version' | 'log'> {
  href?: string;
  image?: string;
  path: string;
}
export interface GridMonth {
  label: string;
  year: number;
  month: number;
  days: (number | null)[];
  total: number;
}
export interface DeskData {
  items: DeskItem[];
  jobs: { role: string; company: string; dates: string }[];
  wins: typeof wins;
  education: typeof education;
  grid: GridMonth[];
  total: number;
  asOf: string;
  releases: { title: string; date: string; item: string }[];
}

const PAGE: Record<Item['kind'], string> = {
  Tool: '/tools',
  Building: '/building',
  Research: '/research',
  Website: '/projects',
  App: '/projects',
  Hardware: '/projects',
  Design: '/designs',
};
/* Argus is left without a link here because its repository was not public when this was written. */
const NO_LINK = ['argus'];

export function pagePath(i: Pick<Item, 'slug' | 'kind'>) {
  if (i.kind === 'Research') return `/research#${i.slug}`;
  if (i.kind === 'Design') return '/designs';
  return `${PAGE[i.kind]}/${i.slug}`;
}

/** The last 12 months, one row per month and one cell per day. Rolling, so it is never empty in January. */
export function toMonths(c: Pick<Contributions, 'weeks' | 'asOf'>): GridMonth[] {
  const days = c.weeks.flat();
  const end = new Date(`${c.asOf}T00:00:00Z`);
  const count = new Map<string, number>();
  days.forEach((v, i) => {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - (days.length - 1 - i));
    count.set(d.toISOString().slice(0, 10), v);
  });
  return Array.from({ length: 12 }, (_, k) => {
    const first = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - 11 + k, 1));
    const year = first.getUTCFullYear(),
      month = first.getUTCMonth();
    const length = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const cells = Array.from(
      { length },
      (_, d) => count.get(`${year}-${String(month + 1).padStart(2, '0')}-${String(d + 1).padStart(2, '0')}`) ?? null,
    );
    return {
      label: first.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' }).slice(0, 3),
      year,
      month,
      days: cells,
      total: cells.reduce<number>((a, b) => a + (b ?? 0), 0),
    };
  });
}

export function deskData(contributions: Contributions, releases: Release[]): DeskData {
  const grid = toMonths(contributions);
  return {
    items: items.map(i => {
      const link = i.action?.href?.startsWith('http') ? i.action.href : i.source;
      return {
        slug: i.slug,
        name: i.name,
        kind: i.kind,
        status: i.status,
        platform: i.platform,
        summary: i.summary,
        features: i.features,
        tech: i.tech,
        version: i.version,
        log: i.log,
        image: i.image,
        path: pagePath(i),
        href: NO_LINK.includes(i.slug) ? undefined : link,
      };
    }),
    jobs: jobs.map(({ role, company, dates }) => ({ role, company, dates })),
    wins,
    education,
    grid,
    total: grid.reduce((a, m) => a + m.total, 0),
    asOf: contributions.asOf,
    releases: releases.filter(r => /^\d{4}-\d{2}-\d{2}/.test(r.date)).map(({ title, date, item }) => ({ title, date, item })),
  };
}
