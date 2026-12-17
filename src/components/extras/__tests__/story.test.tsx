// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { Story } from '../Story';
import { PATH } from '@/data/now';

const mm = (reduce: boolean) => vi.stubGlobal('matchMedia', (q: string) => ({ matches: reduce && q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }));
class IO { observe() {} disconnect() {} unobserve() {} }
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

test('the story opens on what I am doing now, with the time in Colombo', () => {
  mm(false); vi.stubGlobal('IntersectionObserver', IO);
  const { container } = render(<Story />);
  expect(container.querySelector('section#story')).not.toBeNull();
  expect(screen.getByRole('heading', { name: 'Here’s what I’m working on' })).toBeTruthy();
  expect(screen.getByText(/^Colombo, \d{1,2}:\d{2} (am|pm)$/)).toBeTruthy();
});

test('the first thread is the day job, working on the order management system', () => {
  mm(false); vi.stubGlobal('IntersectionObserver', IO);
  render(<Story />);
  const first = screen.getAllByRole('article')[0];
  expect(within(first).getByRole('heading').textContent).toBe('Software engineer at DirectFN');
  expect(first.textContent).toContain('order management system');
});

test('nothing unconfirmed is claimed', () => {
  mm(false); vi.stubGlobal('IntersectionObserver', IO);
  const { container } = render(<Story />);
  expect(container.textContent).not.toMatch(/HTTP server/i);
});

test('the path runs oldest first and ends at now', () => {
  expect(PATH.map(p => p.year)).toEqual(['2019', '2022', '2023', '2025', '2026', 'Now']);
});

test('with reduced motion the path is shown straight away', () => {
  mm(true); vi.stubGlobal('IntersectionObserver', IO);
  render(<Story />);
  const list = screen.getByRole('list', { name: 'How I got here' });
  expect(list.getAttribute('data-in')).toBe('true');
  expect(within(list).getAllByRole('listitem')).toHaveLength(PATH.length);
});
