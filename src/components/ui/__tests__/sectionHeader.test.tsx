// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { SectionHeader } from '../SectionHeader';

const mm = (reduce: boolean) => vi.stubGlobal('matchMedia', (q: string) => ({ matches: reduce && q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }));
class IO { observe() {} disconnect() {} unobserve() {} }
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

test('the title still reads as one heading while its words rise one by one', () => {
  mm(false); vi.stubGlobal('IntersectionObserver', IO);
  render(<SectionHeader no="02" title="Building now" shape={2} color="red" />);
  const h = screen.getByRole('heading', { level: 2 });
  expect(h.textContent).toBe('Building now');
  const words = h.querySelectorAll('[data-w]');
  expect(words).toHaveLength(2);
  expect((words[1] as HTMLElement).style.getPropertyValue('--w')).toBe('1');
});

test('the section shape morphs: it is drawn from a path, not a spinning icon', () => {
  mm(true); vi.stubGlobal('IntersectionObserver', IO);
  const { container } = render(<SectionHeader no="01" title="Tools" shape={3} color="red" />);
  const path = container.querySelector('svg[data-morph] path');
  expect(path?.getAttribute('d')).toMatch(/^M/);
});
