import { expect, test } from 'vitest';
import { cleanText } from '../cleanText';

test('messy copied text becomes one clean sentence', () => {
  expect(cleanText('  HELLO   there,,\n\tplease   send teh\n FILE   today  ')).toBe('Hello there, please send the file today.');
});
test('empty text stays empty', () => {
  expect(cleanText('')).toBe('');
  expect(cleanText('   ')).toBe('');
});
test('a sentence that already ends stays as it is', () => {
  expect(cleanText('all done!')).toBe('All done!');
});
