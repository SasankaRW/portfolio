'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { SearchDialog } from './SearchDialog';
import { LINKEDIN } from '@/data/links';
import s from './shell.module.css';

export const NAV = [
  { href: '/tools', label: 'Tools', icon: 'build' },
  { href: '/building', label: 'Building now', icon: 'construction' },
  { href: '/research', label: 'Research', icon: 'science' },
  { href: '/projects', label: 'Projects', icon: 'language' },
  { href: '/designs', label: 'Designs', icon: 'palette' },
  { href: '/about', label: 'About', icon: 'person' },
];

export function TopBar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearch] = useState(false);
  const prog = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null), pill = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(scrollY > 10);
      if (prog.current) prog.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !t.closest('input,textarea,select,[contenteditable]')) { e.preventDefault(); setSearch(true); }
      if (e.key === 'Escape') { setSearch(false); setMenu(false); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);


  const current = (href: string) => path === href || path.startsWith(href + '/');
  const active = NAV.find(n => current(n.href))?.href;
  const target = hover ?? active;

  /* The pill slides to the link you point at, and back to the page you are on. */
  useEffect(() => {
    const place = () => {
      const p = pill.current, a = target ? navRef.current?.querySelector<HTMLElement>(`a[href="${target}"]`) : null;
      if (!p || !a) return;
      p.style.left = `${a.offsetLeft}px`;
      p.style.width = `${a.offsetWidth}px`;
    };
    place();
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [target]);

  return (
    <>
      <header className={`${s.bar} ${scrolled ? s.sc : ''}`}>
        <i ref={prog} className={s.prog} aria-hidden="true" />
        <Link href="/" className={s.logo} aria-label="Home"><span className={s.lg}>SG</span><span className={s.name}>Sasanka Ravindu</span></Link>
        <nav ref={navRef} className={s.links} aria-label="Sections" onMouseLeave={() => setHover(null)}>
          <i ref={pill} className={s.pill} data-pill data-on={!!target} aria-hidden="true" />
          {NAV.map(n => <Link key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined} data-under={n.href === target || undefined} onMouseEnter={() => setHover(n.href)} onFocus={() => setHover(n.href)} onBlur={() => setHover(null)}>{n.label}</Link>)}
        </nav>
        <button className={s.search} onClick={() => setSearch(true)} aria-label="Search everything"><Icon name="search" /><span>Search</span><kbd>/</kbd></button>
        <a className={s.cta} href={LINKEDIN} target="_blank" rel="noopener">Say hello</a>
        <button className={s.menuBtn} onClick={() => setMenu(m => !m)} aria-expanded={menu} aria-label="Menu"><Icon name={menu ? 'close' : 'menu'} /></button>
      </header>
      {menu && (
        <div className={s.sheet}>
          <Link href="/" onClick={() => setMenu(false)}><Icon name="home" />Home</Link>
          {NAV.map(n => <Link key={n.href} href={n.href} onClick={() => setMenu(false)} aria-current={current(n.href) ? 'page' : undefined}><Icon name={n.icon} />{n.label}</Link>)}
          <a className={s.sheetCta} href={LINKEDIN} target="_blank" rel="noopener">Say hello</a>
        </div>
      )}
      {searchOpen && <SearchDialog onClose={() => setSearch(false)} />}
    </>
  );
}
