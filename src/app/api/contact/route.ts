import { NextResponse } from 'next/server';
import { escapeHtml, isBot, isEmail, oneLine, sendToOwner, tooMany, visitor } from '@/lib/mail';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  if (isBot(body)) return NextResponse.json({ message: 'Email sent successfully' });

  const name = oneLine(body.name, 100);
  const email = oneLine(body.email, 200);
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '';
  if (!name || !message || !isEmail(email)) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  if (tooMany(`contact ${visitor(request)}`)) return NextResponse.json({ error: 'Too many messages' }, { status: 429 });

  try {
    const sent = await sendToOwner({
      replyTo: email,
      subject: `[Portfolio] New message from ${name}`,
      html: `<p><b>From:</b> ${escapeHtml(name)} (${escapeHtml(email)})</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    return sent ? NextResponse.json({ message: 'Email sent successfully' }) : NextResponse.json({ error: 'Could not send' }, { status: 500 });
  } catch (e) {
    console.error('Contact form error:', e);
    return NextResponse.json({ error: 'Could not send' }, { status: 500 });
  }
}
