import { expect, test } from 'vitest';
import { deskData, toMonths } from '../deskData';
import { RUNS, deskHtml } from '../deskHtml';
import { items } from '@/data/items';

const week = (n: number) => Array(7).fill(n);

test('the grid always shows 12 full months, also in early January', () => {
  const g = toMonths({ weeks: [...Array.from({ length: 52 }, () => week(1)), [1, 1, 1, 1, 1]], asOf: '2027-01-02' });
  expect(g).toHaveLength(12);
  expect(g[0]).toMatchObject({ label: 'Feb', year: 2026 });
  expect(g[11]).toMatchObject({ label: 'Jan', year: 2027, total: 2 });
  expect(g[11].days[1]).toBe(1);
  expect(g[11].days[2]).toBeNull();
  expect(g[0].days).toHaveLength(28);
});

test('every program that can be tried is a real item', () => {
  for (const s of RUNS) expect(items.some(i => i.slug === s)).toBe(true);
});

test('the desktop works as plain links and escapes text', () => {
  const d = deskData({ total: 1, weeks: [week(1)], asOf: '2026-12-16', live: false }, [{ title: '<b>x</b>', date: '2026-01-01', href: '', item: 'argus' }]);
  const h = deskHtml(d);
  for (const p of ['/projects', '/building', '/tools', '/research', '/designs', '/contact']) expect(h).toContain(`href="${p}"`);
  expect(h).toContain('&lt;b&gt;x&lt;/b&gt;');
  expect(h).not.toContain('<b>x</b>');
});
