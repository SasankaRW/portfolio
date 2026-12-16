/* Size a canvas for the screen's pixel ratio and return its 2D context with w and h attached. */
export type Ctx = CanvasRenderingContext2D & { w: number; h: number };
export function fitCanvas(c: HTMLCanvasElement): Ctx {
  const d = Math.min(2, devicePixelRatio || 1), w = c.offsetWidth, h = c.offsetHeight;
  c.width = Math.max(1, w * d); c.height = Math.max(1, h * d);
  const x = c.getContext('2d') as Ctx;
  x.setTransform(d, 0, 0, d, 0, 0); x.w = w; x.h = h;
  return x;
}
