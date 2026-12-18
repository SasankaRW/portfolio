'use client';
import QRCode from 'qrcode';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import s from '@/components/item/item.module.css';

/* The full QR tool: text, colours, an optional logo in the middle, and a sharp PNG download. Nothing leaves the browser. */
export function QrTool() {
  const [text, setText] = useState('https://thesasgrid.com');
  const [fg, setFg] = useState('#000000');
  const [bg, setBg] = useState('#ffffff');
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [logoName, setLogoName] = useState('');
  const view = useRef<HTMLCanvasElement>(null);

  const render = async (canvas: HTMLCanvasElement, width: number) => {
    await QRCode.toCanvas(canvas, text || ' ', { width, margin: 2, errorCorrectionLevel: logo ? 'H' : 'M', color: { dark: fg, light: bg } });
    if (logo) {
      const x = canvas.getContext('2d')!, size = canvas.width * 0.2, p = (canvas.width - size) / 2, pad = canvas.width * 0.0125;
      x.fillStyle = bg; x.fillRect(p - pad, p - pad, size + pad * 2, size + pad * 2); x.drawImage(logo, p, p, size, size);
    }
  };
  useEffect(() => { if (view.current) render(view.current, 400).catch(() => {}); });

  const onLogo = (f?: File) => {
    if (!f) { setLogo(null); setLogoName(''); return; }
    const r = new FileReader();
    r.onload = e => { const img = new Image(); img.onload = () => setLogo(img); img.src = e.target?.result as string; };
    r.readAsDataURL(f); setLogoName(f.name);
  };
  const download = async () => {
    const c = document.createElement('canvas');
    await render(c, 1200);
    const a = document.createElement('a'); a.download = 'qr-code.png'; a.href = c.toDataURL('image/png'); a.click();
  };
  const clear = () => { setText(''); setFg('#000000'); setBg('#ffffff'); setLogo(null); setLogoName(''); };

  return (
    <div className={s.qr}>
      <div className={s.qrForm}>
        <label><small>Text or link</small><input value={text} onChange={e => setText(e.target.value)} placeholder="https://example.com" /></label>
        <div className={s.qrColors}>
          <label><small>Code colour</small><input type="color" value={fg} onChange={e => setFg(e.target.value)} /></label>
          <label><small>Background</small><input type="color" value={bg} onChange={e => setBg(e.target.value)} /></label>
        </div>
        <label className={s.file}><small>Logo in the middle (optional)</small><span><Icon name="add_photo_alternate" />{logoName || 'Choose an image'}</span><input type="file" accept="image/*" onChange={e => onLogo(e.target.files?.[0])} /></label>
        <div className={s.qrBtns}>
          <button className="btn btn-fill" onClick={download} disabled={!text}><Icon name="download" />Download PNG</button>
          <button className="btn" onClick={clear}>Clear</button>
        </div>
        <p className={s.note}>Everything happens in your browser. The download is 1200 by 1200 pixels.</p>
      </div>
      <canvas ref={view} className={s.qrCanvas} role="img" aria-label={`QR code for ${text}`} />
    </div>
  );
}
