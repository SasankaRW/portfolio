'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { DeskData } from './deskData';
import { initDesk } from './deskScript';
import './desk.css';

const TASKBAR = `<div id="ut" role="group" aria-label="Taskbar"><button type="button" data-cmd="home" class="sg" aria-label="Show the desktop">SAS</button><div id="tk"></div><button type="button" data-cmd="theme cyan" title="Change the colours">theme: <b id="th">min</b></button><button type="button" data-cmd="sleep">sleep</button><button type="button" id="sn" aria-pressed="false">sound: off</button></div><div id="ss" hidden aria-hidden="true"><pre></pre></div><div id="boot" hidden><div></div><small>Tap to skip</small></div>`;

/** The home page: a terminal desktop. The markup arrives ready from the server, then the script brings it to life. */
export function Desk({ data, html }: { data: DeskData; html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const full = `<div class="dash">${html}</div>${TASKBAR}`;
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const stop = initDesk(root, data, (href: string) => router.push(href));
    return () => { stop(); root.innerHTML = full; };
  }, [data, full, router]);
  return <div ref={ref} className="sasdesk" dangerouslySetInnerHTML={{ __html: full }} />;
}
