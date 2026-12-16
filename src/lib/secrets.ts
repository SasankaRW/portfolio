/* Hidden extras for curious visitors. Each secret counts once; three unlock the Explorer badge. */
const KONAMI = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';
const LABELS = { amber: 'Amber terminal mode', konami: 'The old cheat code', shape: 'Shape shifter', hoop: 'Hat-trick' } as const;
type Id = keyof typeof LABELS;

export function createSecrets(onFind: (label: string, count: number, badge: boolean) => void) {
  const found = new Set<Id>();
  let keys = '';
  let taps: number[] = [];
  const find = (id: Id) => {
    if (found.has(id)) return;
    found.add(id);
    onFind(LABELS[id], found.size, found.size === 3);
  };
  return {
    key(k: string) {
      keys = (keys + k).slice(-80);
      if (keys.toLowerCase().endsWith('amber')) find('amber');
      if (keys.endsWith(KONAMI)) { find('konami'); keys = ''; }
    },
    avatarTap(now: number) {
      taps = [...taps.filter(t => now - t < 2500), now];
      if (taps.length >= 5) find('shape');
    },
    hoopScore(streak: number) { if (streak >= 3) find('hoop'); },
    found: () => [...found] as string[],
  };
}
