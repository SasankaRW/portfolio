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
