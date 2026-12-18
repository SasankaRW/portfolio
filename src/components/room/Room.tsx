'use client';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ROOM_HTML } from './markup';
import { initRoom } from './roomScript';
import './room.css';

/** The home page hero: Sas's room, where every object opens part of the site. */
export function Room() {
  const ref = useRef<HTMLElement>(null);
  const router = useRouter();
  useEffect(() => {
    if (!ref.current) return;
    return initRoom(ref.current, href => router.push(href));
  }, [router]);
  return <section ref={ref} className="sg-room" aria-label="Sas’s room" dangerouslySetInnerHTML={{ __html: ROOM_HTML }} />;
}
