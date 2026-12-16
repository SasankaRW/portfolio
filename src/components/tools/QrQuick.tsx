'use client';
import QRCode from 'qrcode';
import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '@/lib/useReducedMotion';
import { Icon } from '@/components/ui/Icon';
import s from '@/components/sections/sections.module.css';

const SWATCHES = ['#0b0b0e', '#244777', '#573e5c', '#1f4d2e'];

/* A quick QR code that builds out from the centre as you type. Runs only in the browser. */
export function QrQuick({ title = 'QR generator', detailsHref }: { title?: string; detailsHref?: string }) {
  const [text, setText] = useState('https://sasgrid.online');
  const [fg, setFg] = useState(SWATCHES[0]);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!, x = c.getContext('2d')!;
    const q = QRCode.create(text || ' ', { errorCorrectionLevel: 'M' }).modules;
    const n = q.size, size = Math.floor(c.width / (n + 4)), o = (c.width - size * n) / 2, mid = (n - 1) / 2, far = Math.hypot(mid, mid);
    let raf = 0; const t0 = performance.now();
    const draw = (t: number) => {
      const p = prefersReduced() ? 2 : (t - t0) / 450;
      x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = fg;
      for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (q.get(r, col)) {
        const k = Math.max(0, Math.min(1, p * 1.6 - Math.hypot(r - mid, col - mid) / far * 0.6)), z = size * k;
        if (z > 0) x.fillRect(o + col * size + (size - z) / 2, o + r * size + (size - z) / 2, z, z);
      }
      if (p < 2) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [text, fg]);
  const download = () => { const a = document.createElement('a'); a.download = 'qr-code.png'; a.href = cv.current!.toDataURL(); a.click(); };
  return (
    <div className={s.try}>
      <div>
        <div className={s.row}><span className={s.goChip}>Try it here</span><span className={s.scan}><Icon name="qr_code_2" />Scan me</span></div>
        <h3>{title}</h3>
        <p>It runs in your browser, so nothing you type leaves this page.</p>
        <input value={text} onChange={e => setText(e.target.value)} aria-label="Text or link for the QR code" />
        <div className={s.row}>
          <button className="btn btn-fill" onClick={download}><Icon name="download" />Download PNG</button>
          {detailsHref && <a className="btn btn-ton" href={detailsHref}>More options</a>}
        </div>
        <div className={s.sw} role="group" aria-label="Colour">{SWATCHES.map((c, i) => <button key={c} style={{ background: c }} aria-label={`Colour ${i + 1}`} aria-pressed={c === fg} onClick={() => setFg(c)} />)}</div>
      </div>
      <canvas ref={cv} width={336} height={336} role="img" aria-label={`QR code for ${text}`} />
    </div>
  );
}
