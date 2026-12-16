import { expect, test } from 'vitest';
import { answer } from '../ask';

test('Java answer matches the site wording and links Velvet Bloom', () => {
  const a = answer('Do you know Java?');
  expect(a.text).toContain('Java-based systems at DirectFN');
  expect(a.actions.some(x => x.href === '/projects/velvet-bloom')).toBe(true);
});
test('hiring points to LinkedIn first', () => {
  expect(answer('how do I hire you').actions[0].href).toBe('https://linkedin.com/in/sasankaravindu');
});
test('empty or odd questions get the helpful fallback', () => {
  expect(answer('').text.startsWith('I’m not sure')).toBe(true);
  expect(answer('<script>').text.startsWith('I’m not sure')).toBe(true);
});
test('no answer overclaims', () => {
  for (const q of ['java', 'python', 'hire', 'hardware', 'tools', 'building', 'research', 'design', 'study', 'basketball', 'experience', 'who are you', 'where are you from']) {
    const t = answer(q).text.toLowerCase();
    expect(t).not.toContain('every day');
    expect(t).not.toContain('quickest');
  }
});
