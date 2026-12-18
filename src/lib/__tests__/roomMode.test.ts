import { expect, test } from 'vitest';
import { roomMode } from '../roomMode';

test('late night and early morning are asleep', () => {
  expect(roomMode(23, 'Tue')).toBe('night');
  expect(roomMode(3, 'Sat')).toBe('night');
});
test('mornings before work are coffee time', () => {
  expect(roomMode(7, 'Mon')).toBe('morning');
});
test('weekday office hours are work, weekends are not', () => {
  expect(roomMode(13, 'Wed')).toBe('work');
  expect(roomMode(13, 'Sun')).toBe('evening');
});
test('Friday and Saturday nights from 8 pm are gaming, other evenings are coding', () => {
  expect(roomMode(21, 'Fri')).toBe('gaming');
  expect(roomMode(21, 'Sat')).toBe('gaming');
  expect(roomMode(19, 'Fri')).toBe('evening');
  expect(roomMode(21, 'Tue')).toBe('evening');
});
