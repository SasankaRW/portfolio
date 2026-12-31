import type { GuestLine } from '@/data/guestbook';

/** The exact line to paste into src/data/guestbook.ts. JSON strings keep quotes and backslashes harmless. */
export const guestCode = (g: GuestLine) => `  { name: ${JSON.stringify(g.name)}, text: ${JSON.stringify(g.text)}, date: ${JSON.stringify(g.date)} },`;
