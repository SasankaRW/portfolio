'use client';
import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@/lib/useFrame';
import { makeScene } from './draw';
import s from './extras.module.css';

export const CHAPTERS = [
  { year: '2019', bg: '#33190f', c: '#ffc27a', title: 'Where it started', text: 'Finalist in the National Olympiad in Informatics, the same year I became a President’s Scout.', scene: 'camp' },
  { year: '2022', bg: '#231a40', c: '#d3c0ff', title: 'First clients, first degree', text: 'I started freelancing the year I began my IT degree at Moratuwa: full-stack sites, automation and Python tools.', scene: 'code' },
  { year: '2023', bg: '#381a2c', c: '#ffb4c4', title: 'Leading a team', text: 'At LoonsLab I led the team that built MedInvent Connect, a healthcare platform for clinics.', scene: 'pulse' },
  { year: '2025', bg: '#12301f', c: '#9fe0b0', title: 'Software meets hardware', text: 'At Zebra Technologies I connected apps to barcode scanners and RFID readers, and fixed bugs at device level.', scene: 'scan' },
  { year: '2026', bg: '#33233a', c: '#f0c4fa', title: 'Software Engineer at DirectFN', text: 'I work on Java-based systems. So yes, plenty of Java.', scene: 'cup' },
  { year: 'Next', bg: '#101a2c', c: '#a8c8ff', title: 'What I’m building', text: 'Argus, my open source AI helper, and DeepLens, my research on deepfakes.', scene: 'orbit' },
];

/* Pinned while you scroll: the chapters slide sideways, each with a small moving scene. */
export function Story() {
  const sec = useRef<HTMLElement>(null), track = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null);
  const canv = useRef<(HTMLCanvasElement | null)[]>([]);
  const scenes = useRef<((t: number) => void)[]>([]);
  const [idx, setIdx] = useState(0);
  const [near, setNear] = useState(false);
  useEffect(() => {
    scenes.current = canv.current.map((c, i) => makeScene(c, CHAPTERS[i].scene, CHAPTERS[i].c));
    scenes.current.forEach(f => f(2000));
    const io = new IntersectionObserver(es => setNear(es.some(e => e.isIntersecting)));
    io.observe(sec.current!);
    return () => io.disconnect();
  }, []);
  useFrame(t => {
    const el = sec.current!, tr = track.current!, b = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -b.top / Math.max(1, el.offsetHeight - innerHeight)));
    tr.style.transform = `translateX(${-p * (tr.scrollWidth - tr.parentElement!.clientWidth)}px)`;
    if (bar.current) bar.current.style.width = `${p * 100}%`;
    const pos = p * (CHAPTERS.length - 1), ci = Math.round(pos);
    setIdx(i => (i === ci ? i : ci));
    scenes.current.forEach((f, i) => { if (Math.abs(i - pos) < 1.2) f(t); });
  }, near);
  return (
    <section className={s.story} id="story" ref={sec} aria-label="My story">
      <div className={s.pin}>
        <div className={s.sh}><h2>My story</h2><div className={s.prog}><i ref={bar} /></div><span>{idx + 1} / {CHAPTERS.length}</span></div>
        <div className={s.strack} ref={track}>
          {CHAPTERS.map((ch, i) => (
            <article key={ch.year} className={s.chap} style={{ background: ch.bg }}>
              <div className={s.ct}><b className={s.yr} style={{ color: ch.c }}>{ch.year}</b><h3>{ch.title}</h3><p>{ch.text}</p></div>
              <canvas ref={el => { canv.current[i] = el; }} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
