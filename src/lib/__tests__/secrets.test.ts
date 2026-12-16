import { expect, test, vi } from 'vitest';
import { createSecrets } from '../secrets';

const typed = (s: ReturnType<typeof createSecrets>, keys: string[]) => keys.forEach(k => s.key(k));
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

test('typing amber finds amber mode', () => {
  const on = vi.fn(); const s = createSecrets(on);
  typed(s, ['a', 'm', 'b', 'e', 'r']);
  expect(on).toHaveBeenCalledWith('Amber terminal mode', 1, false);
});
test('the Konami code is the second secret', () => {
  const on = vi.fn(); const s = createSecrets(on);
  typed(s, ['a', 'm', 'b', 'e', 'r']); typed(s, KONAMI);
  expect(on).toHaveBeenLastCalledWith('The old cheat code', 2, false);
});
test('a secret counts once', () => {
  const on = vi.fn(); const s = createSecrets(on);
  typed(s, ['a', 'm', 'b', 'e', 'r']); typed(s, ['a', 'm', 'b', 'e', 'r']);
  expect(on).toHaveBeenCalledTimes(1);
  expect(s.found()).toEqual(['amber']);
});
test('five quick avatar taps find the shape shifter, slow taps do not', () => {
  const on = vi.fn(); const slow = createSecrets(on);
  [0, 1000, 2000, 3000, 4000].forEach(t => slow.avatarTap(t));
  expect(on).not.toHaveBeenCalled();
  const quick = createSecrets(on);
  [0, 500, 1000, 1500, 2000].forEach(t => quick.avatarTap(t));
  expect(on).toHaveBeenCalledWith('Shape shifter', 1, false);
});
test('three secrets unlock the Explorer badge', () => {
  const on = vi.fn(); const s = createSecrets(on);
  typed(s, ['a', 'm', 'b', 'e', 'r']); typed(s, KONAMI); s.hoopScore(3);
  expect(on).toHaveBeenLastCalledWith('Hat-trick', 3, true);
});
test('a hoop streak below three is not a secret', () => {
  const on = vi.fn(); const s = createSecrets(on);
  s.hoopScore(2);
  expect(on).not.toHaveBeenCalled();
});
