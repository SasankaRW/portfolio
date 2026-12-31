import { NextResponse } from 'next/server';
import { escapeHtml, isBot, oneLine, sendToOwner, tooMany, visitor } from '@/lib/mail';
import { guestCode } from '@/lib/guest';

const EDIT = 'https://github.com/SasankaRW/portfolio/edit/main/src/data/guestbook.ts';

/** Sends a visitor's line to Sasanka to approve. It is not stored or shown until he adds it to the site. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  if (isBot(body)) return NextResponse.json({ message: 'Sent' });

  const name = oneLine(body.name, 30);
  const text = oneLine(body.text, 120);
  if (!name || !text) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  if (tooMany(`guest ${visitor(request)}`)) return NextResponse.json({ error: 'Too many messages' }, { status: 429 });

  try {
    const line = guestCode({ name, text, date: new Date().toISOString().slice(0, 10) });
    const sent = await sendToOwner({
      subject: `[Guestbook] ${name} left a line`,
      html: `<p><b>${escapeHtml(name)}:</b> ${escapeHtml(text)}</p><p>To show it on the site, open <a href="${EDIT}">guestbook.ts on GitHub</a> and paste this as the first line inside the list, then save. To ignore it, do nothing.</p><pre style="background:#f4f4f4;padding:12px;white-space:pre-wrap">${escapeHtml(line)}</pre>`,
    });
    return sent ? NextResponse.json({ message: 'Sent' }) : NextResponse.json({ error: 'Could not send' }, { status: 500 });
  } catch (e) {
    console.error('Guestbook error:', e);
    return NextResponse.json({ error: 'Could not send' }, { status: 500 });
  }
}
