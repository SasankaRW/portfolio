import { expect, test } from 'vitest';
import { SITE_NAME, SITE_SHORT, TITLE_TEMPLATE } from '../site';

test('the home tab reads "sas.grid · Sasanka\'s library"', () => {
  expect(SITE_NAME).toBe('sas.grid · Sasanka’s library');
});
test('inner pages read "<page> · sas.grid"', () => {
  expect(SITE_SHORT).toBe('sas.grid');
  expect(TITLE_TEMPLATE.replace('%s', 'Projects')).toBe('Projects · sas.grid');
});
