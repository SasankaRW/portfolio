// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { GitHubTile } from '../GitHubTile';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

test('the contributions number counts up the first time it is seen', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  const observed: Element[] = [];
  vi.stubGlobal('IntersectionObserver', class { observe(e: Element) { observed.push(e); } disconnect() {} });
  render(<GitHubTile contributions={{ total: 1342, weeks: [[1, 2, 3]], asOf: '2026-12-17' } as never} repos={[]} />);
  const n = screen.getByText('0');
  expect(observed).toContain(n);
  expect(n.closest('b')?.textContent).toBe('0 contributions');
});
