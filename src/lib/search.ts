import { items, type Item } from '@/data/items';

/* Name prefix first, then name contains, then summary, tech or platform. */
export function search(q: string, list: Item[] = items): Item[] {
  const t = q.toLowerCase().trim();
  if (!t) return [];
  const score = (i: Item) => {
    const n = i.name.toLowerCase();
    if (n.startsWith(t)) return 3;
    if (n.includes(t)) return 2;
    const rest = `${i.kind} ${i.summary} ${i.tech.join(' ')} ${i.platform}`.toLowerCase();
    return rest.includes(t) ? 1 : 0;
  };
  return list.map(i => [score(i), i] as const).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
}
