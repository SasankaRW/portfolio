import { expect, test } from 'vitest';
import { SITE_NAME, SITE_SHORT, TITLE_TEMPLATE } from '../site';

test('the home tab names the site and its owner', () => {
  expect(SITE_NAME).toBe('SAS.GRID · Sasanka Ravindu');
});
test('inner pages read "<page> · sas.grid"', () => {
  expect(SITE_SHORT).toBe('sas.grid');
  expect(TITLE_TEMPLATE.replace('%s', 'Projects')).toBe('Projects · sas.grid');
});
