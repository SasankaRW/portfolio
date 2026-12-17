import type { Contributions, Repo } from '@/lib/github';
import { Icon } from '@/components/ui/Icon';
import { CountUp } from '@/components/home/CountUp';
import { GITHUB } from '@/data/links';
import s from './extras.module.css';

const ago = (from: string, to: string) => {
  const n = Math.round((new Date(to).getTime() - new Date(from).getTime()) / 864e5);
  return n < 1 ? 'today' : n === 1 ? 'yesterday' : n < 14 ? `${n} days ago` : n < 60 ? `${Math.round(n / 7)} weeks ago` : `${Math.round(n / 30)} months ago`;
};

/* Contributions over the last six months and the repos Sasanka picked. */
export function GitHubTile({ contributions, repos }: { contributions: Contributions; repos: Repo[] }) {
  const weeks = contributions.weeks.slice(-26), max = Math.max(1, ...weeks.flat());
  const lv = (v: number) => (v === 0 ? 0 : v < max * 0.15 ? 1 : v < max * 0.35 ? 2 : v < max * 0.6 ? 3 : 4);
  return (
    <div className={s.gh}>
      <div className={s.ghTop}>
        <span className={s.gico}><Icon name="code" /></span>
        <div><b><CountUp n={contributions.total} /> contributions</b><small>on GitHub in the last year</small></div>
        <a className={s.ghLink} href={GITHUB} target="_blank" rel="noopener">SasankaRW<Icon name="arrow_forward" /></a>
      </div>
      <div className={s.cal} aria-label="Activity over the last six months">
        {weeks.map((w, i) => <div key={i} style={{ ['--i' as string]: i }}>{w.map((v, j) => <i key={j} className={s[`l${lv(v)}`]} title={`${v}`} />)}</div>)}
      </div>
      <ul className={s.repos}>
        {repos.map(r => (
          <li key={r.name}><a href={r.url} target="_blank" rel="noopener"><b>{r.name}</b><span><i className={`${s.lang} ${s[`lang${r.language}`] ?? ''}`} />{r.language || 'Code'}{r.pushedAt && ` · pushed ${ago(r.pushedAt, contributions.asOf)}`}</span></a></li>
        ))}
      </ul>
    </div>
  );
}
