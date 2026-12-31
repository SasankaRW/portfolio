import { afterEach, beforeEach, expect, test, vi } from 'vitest';
const send = vi.fn(async (mail: { html: string; subject: string }) => ({ error: mail ? null : null }));
vi.mock('resend', () => ({ Resend: class { emails = { send }; } }));
import { escapeHtml, isEmail, oneLine, tooMany } from '../mail';
import { guestCode } from '../guest';
import { POST as contact } from '@/app/api/contact/route';
import { POST as guest } from '@/app/api/guestbook/route';

const req = (body: unknown, ip: string) => new Request('http://x/', { method: 'POST', headers: { 'x-forwarded-for': ip }, body: JSON.stringify(body) });
beforeEach(() => { vi.stubEnv('RESEND_API_KEY', 're_test'); send.mockClear(); });
afterEach(() => vi.unstubAllEnvs());

test('visitor text cannot add HTML or extra lines', () => {
  expect(escapeHtml('<a href="x">')).not.toMatch(/[<>"]/);
  expect(oneLine('a\r\nBcc: b\u2028c', 50)).toBe('a Bcc: b c');
  expect(oneLine('x'.repeat(99), 10)).toHaveLength(10);
  expect(isEmail('a@b.lk')).toBe(true);
  expect(isEmail('a@b.lk\nx')).toBe(false);
});
test('the contact form sends safe HTML', async () => {
  const r = await contact(req({ name: 'Ann<b>', email: 'a@b.lk', message: '<img src=x>' }, '1'));
  expect(r.status).toBe(200);
  expect(send.mock.calls[0][0].html).not.toContain('<img');
  expect(send.mock.calls[0][0].html).not.toContain('Ann<b>');
});
test('bad input and bots send nothing', async () => {
  expect((await contact(req({ name: 'A', email: 'nope', message: 'x' }, '2'))).status).toBe(400);
  expect((await contact(req({ name: { a: 1 }, email: 'a@b.lk', message: 'x' }, '2'))).status).toBe(400);
  expect((await contact(req({ name: 'A', email: 'a@b.lk', message: 'x', website: 'spam' }, '2'))).status).toBe(200);
  expect((await guest(req({ name: '', text: 'x' }, '2'))).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
});
test('a fifth message in ten minutes is refused, then allowed later', async () => {
  for (let i = 0; i < 4; i++) expect((await guest(req({ name: 'A', text: 'hi' }, '3'))).status).toBe(200);
  expect((await guest(req({ name: 'A', text: 'hi' }, '3'))).status).toBe(429);
  for (let i = 0; i < 4; i++) tooMany('k', 0);
  expect(tooMany('k', 1)).toBe(true);
  expect(tooMany('k', 11 * 60_000)).toBe(false);
});
test('the line to paste is valid code whatever the visitor types', () => {
  const g = { name: 'O"Neil', text: "`${x}` \\ it's", date: '2026-12-31' };
  expect(new Function(`return [${guestCode(g)}]`)()).toEqual([g]);
});
