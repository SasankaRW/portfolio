import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { getContributions, getRepos, getReleases, PICKED_REPOS } from '../github';

beforeEach(() => { delete process.env.GITHUB_TOKEN; });
afterEach(() => { vi.unstubAllGlobals(); delete process.env.GITHUB_TOKEN; });

describe('getContributions', () => {
  test('without a token it uses the snapshot and never calls GitHub', async () => {
    const f = vi.fn(); vi.stubGlobal('fetch', f);
    const c = await getContributions();
    expect(f).not.toHaveBeenCalled();
    expect(c.total).toBe(1155);
    expect(c.live).toBe(false);
  });
  test('with a token and a network error it falls back to the snapshot', async () => {
    process.env.GITHUB_TOKEN = 'x';
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
    expect(await getContributions()).toMatchObject({ total: 1155, live: false });
  });
  test('with a token and a valid answer it returns live data', async () => {
    process.env.GITHUB_TOKEN = 'x';
    const body = { data: { user: { contributionsCollection: { contributionCalendar: { totalContributions: 1300, weeks: [{ contributionDays: [{ date: '2026-12-17', contributionCount: 4 }] }] } } } } };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => body }));
    const c = await getContributions();
    expect(c).toMatchObject({ total: 1300, live: true, asOf: '2026-12-17' });
    expect(c.weeks).toEqual([[4]]);
  });
});

describe('getRepos', () => {
  test('uses the picked repos and falls back per repo', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => url.endsWith('/typer')
      ? { ok: false, status: 403, json: async () => ({}) }
      : { ok: true, json: async () => ({ name: url.split('/').pop(), language: 'Go', pushed_at: '2026-12-01T00:00:00Z', html_url: 'u' }) }));
    const r = await getRepos();
    expect(r.map(x => x.name)).toEqual(PICKED_REPOS);
    expect(r.find(x => x.name === 'typer')!.language).toBe('Python');
    expect(r.find(x => x.name === 'argus')!.language).toBe('Go');
  });
});

describe('getReleases', () => {
  test('falls back to the snapshot and keeps the paper, newest first', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
    const r = await getReleases();
    expect(r.some(x => x.item === 'adversarial-attacks' && x.date === '2024')).toBe(true);
    expect(r[0].title).toBe('Argus 0.10.1');
    const dates = r.map(x => x.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});

describe('release titles', () => {
  test('Auto typer releases get a readable title, not the file name', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => ({ ok: true, json: async () => url.includes('/typer/')
      ? [{ name: 'typer.exe', tag_name: 'v0.1.0', published_at: '2025-12-08T19:00:00Z', html_url: 'u' }]
      : [] })));
    const r = await getReleases();
    expect(r.find(x => x.item === 'auto-typer')!.title).toBe('Auto typer 0.1.0');
  });
  test('the snapshot already uses the readable title', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('down')));
    const r = await getReleases();
    expect(r.find(x => x.item === 'auto-typer')!.title).toBe('Auto typer 0.1.0');
  });
});
