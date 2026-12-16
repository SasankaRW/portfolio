/* Material shapes as a radius for every angle, so any shape can morph into any other. */
export type ShapeKind = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const N = 96;
const FN: Record<ShapeKind, (a: number) => number> = {
  0: () => 1,
  1: a => (1 + 0.075 * Math.cos(12 * a)) / 1.075,
  2: a => (1 + 0.2 * Math.cos(4 * a)) / 1.2,
  3: a => (1 + 0.13 * Math.cos(8 * a)) / 1.13,
  4: a => (Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4) ** -0.25 / 1.19,
  5: a => (1 + 0.11 * Math.cos(6 * a)) / 1.11,
  6: a => (1 + 0.16 * Math.cos(3 * a)) / 1.16,
};
export const radii = (k: ShapeKind) => Array.from({ length: N }, (_, i) => FN[k](i / N * Math.PI * 2));

export function pathFromRadii(r: number[], rotation = 0): string {
  let d = '';
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2 + rotation, k = r[i] * 48;
    d += (i ? 'L' : 'M') + (50 + Math.cos(a) * k).toFixed(1) + ' ' + (50 + Math.sin(a) * k).toFixed(1);
  }
  return d + 'Z';
}
export const shapePath = (k: ShapeKind, rotation = 0) => pathFromRadii(radii(k), rotation);
export function morphPath(from: ShapeKind, to: ShapeKind, t: number, rotation = 0): string {
  const a = radii(from), b = radii(to);
  return pathFromRadii(a.map((v, i) => v + (b[i] - v) * t), rotation);
}
