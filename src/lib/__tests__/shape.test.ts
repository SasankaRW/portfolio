import { expect, test } from 'vitest';
import { shapePath, morphPath } from '../shape';

test('a shape path is a closed 96-point outline', () => {
  const d = shapePath(1);
  expect(d.startsWith('M')).toBe(true);
  expect(d.endsWith('Z')).toBe(true);
  expect(d.split(/[ML]/).filter(Boolean).length).toBe(96);
});
test('morphing starts and ends on the two shapes', () => {
  expect(morphPath(1, 2, 0)).toBe(shapePath(1));
  expect(morphPath(1, 2, 1)).toBe(shapePath(2));
});
test('every shape stays inside the 100 by 100 box', () => {
  for (const k of [0, 1, 2, 3, 4, 5, 6] as const) {
    const nums = shapePath(k).replace(/[MLZ]/g, ' ').trim().split(/\s+/).map(Number);
    expect(Math.min(...nums)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...nums)).toBeLessThanOrEqual(100);
  }
});
