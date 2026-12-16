import { expect, test } from 'vitest';
import { search } from '../search';

test('blank queries return nothing', () => {
  expect(search('')).toEqual([]);
  expect(search('   ')).toEqual([]);
});
test('finds items by technology', () => {
  const slugs = search('python').map(i => i.slug);
  expect(slugs).toContain('auto-typer');
  expect(slugs).toContain('argus');
});
test('odd input does not throw', () => {
  expect(Array.isArray(search('C#'))).toBe(true);
  expect(Array.isArray(search('<script>'))).toBe(true);
});
test('name matches rank before summary matches', () => {
  const slugs = search('tra').map(i => i.slug);
  expect(slugs.indexOf('tracker')).toBeGreaterThanOrEqual(0);
  expect(slugs.indexOf('tracker')).toBeLessThan(slugs.indexOf('island-safaris') < 0 ? Infinity : slugs.indexOf('island-safaris'));
});
