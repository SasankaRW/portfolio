// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

let path = '/about';
vi.mock('next/navigation', () => ({ usePathname: () => path, useRouter: () => ({ push: vi.fn() }) }));
import { TopBar } from '../TopBar';

afterEach(cleanup);

test('marks the page you are on', () => {
  path = '/about';
  render(<TopBar />);
  expect(screen.getByRole('link', { name: 'About' }).getAttribute('aria-current')).toBe('page');
});

test('the Work menu opens, lists every kind of work, and Escape closes it', () => {
  path = '/projects/velvet-bloom';
  render(<TopBar />);
  const work = screen.getByRole('button', { name: /^Work/ });
  expect(work.hasAttribute('data-on')).toBe(true);
  fireEvent.click(work);
  for (const n of [/Projects/, /Building now/, /Free tools/, /Designs/]) expect(screen.getByRole('link', { name: n })).toBeTruthy();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(work.getAttribute('aria-expanded')).toBe('false');
});

test('on the home page a link opens a window, and elsewhere it stays a normal link', () => {
  const opened: string[] = [];
  const on = (e: Event) => opened.push((e as CustomEvent<string>).detail);
  window.addEventListener('desk:open', on);
  path = '/';
  const { unmount } = render(<TopBar />);
  fireEvent.click(screen.getByRole('link', { name: 'Research' }));
  expect(opened).toEqual(['research']);
  fireEvent.click(screen.getByRole('button', { name: /^Work/ }));
  fireEvent.click(screen.getByRole('link', { name: /Projects/ }));
  expect(opened).toEqual(['research', 'projects']);
  unmount();
  path = '/tools';
  render(<TopBar />);
  screen.getByRole('link', { name: 'About' }).addEventListener('click', e => e.preventDefault());
  fireEvent.click(screen.getByRole('link', { name: 'About' }));
  expect(opened).toHaveLength(2);
  window.removeEventListener('desk:open', on);
});
