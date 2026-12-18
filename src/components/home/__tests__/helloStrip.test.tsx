// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { HelloStrip } from '../HelloStrip';
afterEach(cleanup);

const live = [{ text: '1,155 GitHub contributions this year', href: 'https://github.com/SasankaRW' }];

test('keeps the question box and answers a suggested question', () => {
  render(<HelloStrip live={live} />);
  expect(screen.getByRole('textbox', { name: /ask me a question/i })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Do you know Java?' }));
  expect(screen.getAllByText('Do you know Java?').length).toBeGreaterThan(1);
});
test('keeps the ways to reach Sas and the quick facts', () => {
  render(<HelloStrip live={live} />);
  for (const n of [/say hello/i, /resume/i, /github$/i, /linkedin/i]) expect(screen.getByRole('link', { name: n })).toBeTruthy();
  expect(document.body.textContent).toContain('Java, web, tools');
  expect(document.body.textContent).toContain('1,155 GitHub contributions this year');
});
