'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import s from './shell.module.css';

/* The home page has its own taskbar at the bottom, so the footer only shows on the other pages. */
export function Footer() {
  if (usePathname() === '/') return null;
  return (
    <footer className={s.foot}>
      <span>© 2026 Sasanka Ravindu</span>
      <Link href="/">C:\&gt; back to the terminal</Link>
      <span>Made in Sri Lanka</span>
    </footer>
  );
}
