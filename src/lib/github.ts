/* GitHub data for the site. Public data needs no token; the contribution calendar needs GITHUB_TOKEN.
   Anything that fails falls back to the committed snapshot, so pages always build. */
import snapshot from '@/data/github-snapshot.json';

export const USER = 'SasankaRW';
export const PICKED_REPOS = ['argus', 'typer', 'Basketball_ScoreBoard', 'IslandSafaris'];
const REVALIDATE = 21600; // 6 hours

export interface Contributions { total: number; weeks: number[][]; asOf: string; live: boolean }
export interface Repo { name: string; language: string; pushedAt: string; url: string }
export interface Release { title: string; date: string; note?: string; href: string; item: string }

const PAPER: Release = { title: 'Adversarial attacks on machine learning', date: '2024', item: 'adversarial-attacks', href: '/research/Analysis_of_Adversarial_Attacks.pdf', note: 'Literature review, full paper online' };
const RELEASE_REPOS: Record<string, string> = { argus: 'argus', typer: 'auto-typer' };

const snap = (): Contributions => ({ ...snapshot.contributions, live: false });

export async function getContributions(): Promise<Contributions> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return snap();
  try {
    const query = `{user(login:"${USER}"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
      next: { revalidate: REVALIDATE },
    } as RequestInit);
    if (!res.ok) return snap();
    const cal = (await res.json())?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal?.weeks?.length) return snap();
    const days = cal.weeks.flatMap((w: { contributionDays: { date: string }[] }) => w.contributionDays);
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: { contributionDays: { contributionCount: number }[] }) => w.contributionDays.map(d => d.contributionCount)),
      asOf: days[days.length - 1].date,
      live: true,
    };
  } catch {
    return snap();
  }
}

async function getJSON(url: string) {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, next: { revalidate: REVALIDATE } } as RequestInit);
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json();
}

export async function getRepos(names: string[] = PICKED_REPOS): Promise<Repo[]> {
  return Promise.all(names.map(async name => {
    const fallback = snapshot.repos.find(r => r.name === name) ?? { name, language: '', pushedAt: '', url: `https://github.com/${USER}/${name}` };
    try {
      const r = await getJSON(`https://api.github.com/repos/${USER}/${name}`);
      return { name, language: r.language ?? '', pushedAt: r.pushed_at ?? fallback.pushedAt, url: r.html_url ?? fallback.url };
    } catch {
      return fallback;
    }
  }));
}

export async function getReleases(): Promise<Release[]> {
  const lists = await Promise.all(Object.entries(RELEASE_REPOS).map(async ([repo, item]) => {
    try {
      const r: { name?: string; tag_name: string; published_at: string; html_url: string }[] = await getJSON(`https://api.github.com/repos/${USER}/${repo}/releases?per_page=20`);
      return r.map(x => ({ title: item === 'auto-typer' ? `Auto typer ${x.tag_name.replace(/^v/, '')}` : x.name || x.tag_name, date: x.published_at.slice(0, 10), href: x.html_url, item }));
    } catch {
      return snapshot.releases.filter(x => x.item === item);
    }
  }));
  return [...lists.flat(), PAPER].sort((a, b) => b.date.localeCompare(a.date));
}
