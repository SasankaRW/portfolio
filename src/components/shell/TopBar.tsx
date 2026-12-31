'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { deskClick } from '@/lib/deskLink';
import { colomboNow } from '@/lib/colombo';
import { RESUME } from '@/data/links';
import { SearchDialog } from './SearchDialog';
import s from './shell.module.css';

/* Everything he makes sits under one "Work" menu, so the bar stays short. */
const WORK = [
  { href: '/projects', label: 'Projects', text: 'Websites, apps and hardware' },
  { href: '/building', label: 'Building now', text: 'What I make after hours' },
  { href: '/tools', label: 'Free tools', text: 'Use or download them' },
  { href: '/designs', label: 'Designs', text: 'Flyers, labels and screens' },
];
const LINKS = [{ href: '/research', label: 'Research' }, { href: '/about', label: 'About' }];

/** Colombo time and whether he is likely to be awake. Empty until the page is running, so server and browser agree. */
function Status() {
  const [now, setNow] = useState<{ time: string; text: string; awake: boolean } | null>(null);
  useEffect(() => {
    const tick = () => { const c = colomboNow(); setNow({ time: `${c.h}:${c.m} ${c.ampm}`, text: c.status, awake: !c.status.startsWith('Asleep') }); };
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return <span className={s.status} data-awake={now?.awake} title={now?.text}>{now && <><i aria-hidden="true" />{now.time}<span> in Colombo</span></>}</span>;
}

export function TopBar() {
  const path = usePathname();
  const [work, setWork] = useState(false);
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearch] = useState(false);
  const workRef = useRef<HTMLDivElement>(null);
  const current = (href: string) => path === href || path.startsWith(href + '/');
  const close = () => { setWork(false); setMenu(false); };
  const go = (href: string) => (e: React.MouseEvent) => { deskClick(e, path, href); close(); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !t.closest('input,textarea,select,[contenteditable]')) { e.preventDefault(); setSearch(true); }
      if (e.key === 'Escape') { setSearch(false); setMenu(false); setWork(false); }
    };
    const away = (e: PointerEvent) => { if (!workRef.current?.contains(e.target as Node)) setWork(false); };
    addEventListener('keydown', key);
    addEventListener('pointerdown', away);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', away); };
  }, []);

  const link = (n: { href: string; label: string }) => <Link key={n.href} href={n.href} onClick={go(n.href)} aria-current={current(n.href) ? 'page' : undefined}>{n.label}</Link>;

  return (
    <>
      <header className={s.bar}>
        <Link href="/" className={s.logo} aria-label="SAS.GRID home" onClick={close}>SAS.GRID</Link>
        <nav className={s.links} aria-label="Main">
          <div ref={workRef} className={s.work} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setWork(false); }}>
            <button onClick={() => setWork(w => !w)} aria-expanded={work} data-on={WORK.some(w => current(w.href)) || undefined}>Work<span className={s.arrow} aria-hidden="true">▾</span></button>
            {work && <div className={s.drop}>{WORK.map(n => <Link key={n.href} href={n.href} onClick={go(n.href)} aria-current={current(n.href) ? 'page' : undefined}><b>{n.label}</b><span>{n.text}</span></Link>)}</div>}
          </div>
          {LINKS.map(link)}
          <a href={RESUME} target="_blank" rel="noopener">Resume</a>
        </nav>
        <button className={s.search} onClick={() => setSearch(true)} aria-label="Search everything"><Icon name="search" /><span>Search my work</span><kbd>/</kbd></button>
        <Status />
        <Link className={s.cta} href="/contact" onClick={go('/contact')}>Say hello</Link>
        <button className={s.menuBtn} onClick={() => setMenu(m => !m)} aria-expanded={menu}>{menu ? 'Close' : 'Menu'}</button>
      </header>
      {menu && (
        <nav className={s.sheet} aria-label="Menu">
          {[{ href: '/', label: 'Home' }, ...WORK, ...LINKS].map(n => <Link key={n.href} href={n.href} onClick={go(n.href)} aria-current={(n.href === '/' ? path === '/' : current(n.href)) ? 'page' : undefined}>{n.label}</Link>)}
          <a href={RESUME} target="_blank" rel="noopener">Resume</a>
          <Link className={s.sheetCta} href="/contact" onClick={go('/contact')}>Say hello</Link>
        </nav>
      )}
      {searchOpen && <SearchDialog onClose={() => setSearch(false)} />}
    </>
  );
}
