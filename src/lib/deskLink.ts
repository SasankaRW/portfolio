/* Lets the top bar and search open windows on the home page, instead of leaving it for a separate page. */
import type { MouseEvent } from 'react';

export const DESK_OPEN = 'desk:open';
export const openInDesk = (command: string) => window.dispatchEvent(new CustomEvent(DESK_OPEN, { detail: command }));

/** On the home page a plain click opens a window. Anywhere else, or with Ctrl, Cmd or Shift, the link works as usual. */
export function deskClick(e: MouseEvent, path: string, href: string) {
  if (path !== '/' || href === '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return false;
  e.preventDefault();
  openInDesk(href.slice(1));
  return true;
}
