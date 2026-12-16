import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Shape } from '@/components/ui/Shape';
import { CountUp } from './CountUp';
import { milestones } from '@/data/path';
import { ofKind, workItems } from '@/data/items';
import s from './home.module.css';

/* Now, Studied, Researching, then the counts: one colour-coded strip. */
export function FactStrip() {
  const facts = [
    { icon: 'work', label: 'Now', text: 'Engineer at DirectFN', href: '/about', tone: s.sfNow },
    { icon: 'school', label: 'Studied', text: 'BSc IT, Moratuwa', href: '/about', tone: s.sfStudy },
    { icon: 'science', label: 'Researching', text: 'Deepfake detection', href: '/research#deeplens', tone: s.sfRes },
  ];
  const counts = [
    { n: ofKind('Tool').length, label: 'Tools', href: '/tools' },
    { n: ofKind('Building').length, label: 'Building', href: '/building' },
    { n: workItems().length, label: 'Projects', href: '/projects' },
    { n: ofKind('Design').length, label: 'Designs', href: '/designs' },
  ];
  return (
    <div className={`${s.tile} ${s.strip}`}>
      {facts.map(f => <Link key={f.label} href={f.href} className={`${s.sf} ${f.tone}`}><Icon name={f.icon} /><span><small>{f.label}</small><b>{f.text}</b></span></Link>)}
      <span className={s.sdiv} />
      {counts.map(c => <Link key={c.label} href={c.href} className={s.sn}><b><CountUp n={c.n} /></b><small>{c.label}</small></Link>)}
    </div>
  );
}

export function PathTile() {
  return (
    <div className={`${s.tile} ${s.path}`}>
      <div className={s.th}><h2>My path</h2><Link href="#story" className={s.ghost}>Play my story<Icon name="arrow_downward" /></Link></div>
      <ol className={s.tl} data-tl>
        {milestones.map((m, i) => (
          <li key={m.title} style={{ ['--i' as string]: i }} className={i === milestones.length - 1 ? s.cur : ''}>
            <i>{m.year}</i><span className={s.dot} /><b>{m.title}</b><small>{m.detail}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function WinsTile() {
  const w = [['trophy', '10th in Sri Lanka', 'Google Hash Code'], ['trophy', 'SLUG champions', 'Managed the Moratuwa team'], ['person', 'President’s Scout', '2019']];
  return (
    <div className={`${s.tile} ${s.wins}`}>
      {w.map(([icon, t, d]) => (
        <div key={t}><span className={s.wb}><Shape kind={1} color="rgba(0,0,0,.22)" spin /><Icon name={icon} /></span><span><b>{t}</b>{d}</span></div>
      ))}
    </div>
  );
}
