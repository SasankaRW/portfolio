// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
import { Room } from '../Room';
afterEach(cleanup);

test('the room welcomes visitors to sas.grid and shows the name', () => {
  const { container } = render(<Room />);
  expect(container.textContent).toContain('Welcome to sas.grid');
  expect(container.textContent).toContain('Sasanka');
});
test('objects in the room link to parts of the site', () => {
  render(<Room />);
  const href = (name: RegExp) => screen.getByRole('link', { name }).getAttribute('href');
  expect(href(/about me/i)).toBe('/about');
  expect(href(/projects shelf/i)).toBe('/projects');
  expect(href(/what i’m building/i)).toBe('/building');
  expect(href(/leave a note/i)).toBe('/contact');
  expect(href(/research/i)).toBe('/research');
  expect(href(/tools you can use/i)).toBe('/tools');
});
test('the name in the room is the page heading', () => {
  render(<Room />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Sasanka');
});
