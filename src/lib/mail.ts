/* Shared by the contact form and the guestbook: checks what visitors send, and makes it safe to put in an email. */
import { Resend } from 'resend';

export const OWNER = 'sasankarw@gmail.com';
const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;

/** One tidy line: no line breaks or control characters, and never longer than `max`. */
export const oneLine = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : '');
export const isEmail = (v: string) => v.length <= 200 && EMAIL.test(v);
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* A light limit per visitor. It is kept in memory, so it resets when the server restarts: enough to stop simple floods. */
const seen = new Map<string, number[]>();
export function tooMany(key: string, now = Date.now(), max = 4, windowMs = 10 * 60_000) {
  if (seen.size > 2000) seen.clear();
  const recent = (seen.get(key) ?? []).filter(t => now - t < windowMs);
  if (recent.length >= max) return true;
  seen.set(key, [...recent, now]);
  return false;
}
export const visitor = (r: Request) => r.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

/** Bots fill in every box. People never see "website", so anything in it means a bot. */
export const isBot = (body: Record<string, unknown>) => typeof body.website === 'string' && body.website.trim() !== '';

export async function sendToOwner(mail: { subject: string; html: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key || key.includes('your_api_key_here')) {
    console.warn('RESEND_API_KEY is missing, so the message was not sent.');
    return false;
  }
  const { error } = await new Resend(key).emails.send({ from: 'Portfolio <onboarding@resend.dev>', to: OWNER, ...mail });
  if (error) console.error('Resend error:', error.message);
  return !error;
}
