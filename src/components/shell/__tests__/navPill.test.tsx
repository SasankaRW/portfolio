// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';

let path = '/projects';
vi.mock('next/navigation', () => ({ usePathname: () => path }));
import { TopBar } from '../TopBar';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

test('a pill sits behind the menu link for the page you are on', () => {
  path = '/projects';
  const { container } = render(<TopBar />);
  const pill = container.querySelector('[data-pill]') as HTMLElement;
  expect(pill).not.toBeNull();
  expect(pill.dataset.on).toBe('true');
});

test('on the home page no menu link is current, so the pill is hidden', () => {
  path = '/';
  const { container } = render(<TopBar />);
  expect((container.querySelector('[data-pill]') as HTMLElement).dataset.on).toBe('false');
});
