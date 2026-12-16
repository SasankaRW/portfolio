// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useFrame } from '../useFrame';

const mm = (reduce: boolean) => vi.stubGlobal('matchMedia', (q: string) => ({ matches: reduce && q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }));
afterEach(() => vi.unstubAllGlobals());

test('no animation frames run when the visitor prefers reduced motion', () => {
  mm(true);
  const raf = vi.fn(); vi.stubGlobal('requestAnimationFrame', raf);
  renderHook(() => useFrame(() => {}, true));
  expect(raf).not.toHaveBeenCalled();
});
test('no animation frames run while inactive', () => {
  mm(false);
  const raf = vi.fn(); vi.stubGlobal('requestAnimationFrame', raf);
  renderHook(() => useFrame(() => {}, false));
  expect(raf).not.toHaveBeenCalled();
});
test('frames run when active and motion is allowed', () => {
  mm(false);
  const raf = vi.fn(() => 1); vi.stubGlobal('requestAnimationFrame', raf); vi.stubGlobal('cancelAnimationFrame', vi.fn());
  renderHook(() => useFrame(() => {}, true));
  expect(raf).toHaveBeenCalled();
});
