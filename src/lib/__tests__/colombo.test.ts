import { expect, test } from 'vitest';
import { colomboNow } from '../colombo';

test('a weekday morning in Colombo is work time', () => {
  expect(colomboNow(new Date('2026-12-16T04:00:00Z'))).toEqual({ h: 9, m: '30', ampm: 'am', status: 'At work, probably writing Java' });
});
test('a Saturday late morning is the weekend', () => {
  expect(colomboNow(new Date('2026-12-19T06:00:00Z')).status).toBe('Weekend. Maybe at the basketball court');
});
test('late night says asleep', () => {
  expect(colomboNow(new Date('2026-12-16T20:00:00Z')).status).toBe('Asleep, probably. Messages wait till morning');
});
test('weekday evening', () => {
  expect(colomboNow(new Date('2026-12-16T14:00:00Z'))).toMatchObject({ h: 7, ampm: 'pm', status: 'Evening. Probably building Argus' });
});
