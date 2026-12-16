import Link from 'next/link';
import { pageMeta } from '@/lib/meta';
import { jobs, wins, education } from '@/data/path';
import { PageHeader } from '@/components/ui/PageHeader';
import { Icon } from '@/components/ui/Icon';
import { Shape } from '@/components/ui/Shape';
import { HoopGame } from '@/components/extras/HoopGame';
import { ContactCard } from '@/components/sections/Sections';
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import s from '@/components/about/about.module.css';

export const metadata = pageMeta('About', 'Background, skills, and highlights from Sasanka Wakkumbura\'s software engineering journey.', '/about');

export default function AboutPage() {
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'About' }]} title="About me" lede="Software engineer in Sri Lanka. I build Java-based systems at DirectFN, and make the tools and apps on this site in my own time." />
      <section className={s.intro}>
        <div className={s.bio}>
          <div className={s.who}><span className={s.av}><Shape kind={1} color="var(--pri)" /><b>SR</b></span><div><b>Sasanka Ravindu</b><span>Software Engineer, DirectFN · Sri Lanka</span></div></div>
          <p>I started freelancing in 2022, the same year I began my IT degree at the University of Moratuwa. Since then I’ve led a product team at LoonsLab, built React apps at Metacoders, and connected software to barcode scanners and RFID readers at Zebra Technologies.</p>
          <p>Today I work on Java-based systems at DirectFN. Outside work I build my own tools, research deepfake detection, and spend a lot of time around basketball.</p>
          <div className={s.row}>
            <a className="btn btn-fill" href={LINKEDIN} target="_blank" rel="noopener"><Icon name="person" />Say hello</a>
            <a className="btn" href={RESUME} target="_blank" rel="noopener"><Icon name="description" />Resume</a>
            <a className="btn" href={GITHUB} target="_blank" rel="noopener"><Icon name="code" />GitHub</a>
          </div>
        </div>
        <dl className={s.facts}>
          {[['Role', 'Software Engineer'], ['Company', 'DirectFN Sri Lanka'], ['Based in', 'Sri Lanka'], ['Degree', 'BSc in IT, Moratuwa'], ['Main language', 'Java'], ['Also', 'Python, TypeScript, Kotlin']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
      <section className={s.sec}>
        <h2>Experience</h2>
        <ol className={s.xp}>
          {jobs.map((j, i) => (
            <li key={j.company + j.role} className={i === 0 ? s.cur : ''}>
              <span className={s.xy}>{j.dates}</span><span className={s.dot} />
              <div><b>{j.role}</b><em>{j.company}</em><ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul></div>
            </li>
          ))}
        </ol>
      </section>
      <section className={`${s.sec} ${s.two}`}>
        <div><h2>Education</h2><div className={s.stack}>{education.map(e => <div key={e.title} className={s.mini}><span className={s.sq}><Icon name={e.icon} /></span><div><b>{e.title}</b><p>{e.detail}</p></div></div>)}</div></div>
        <div><h2>Wins</h2><div className={s.stack}>{wins.map(w => <div key={w.title} className={s.mini}><span className={`${s.sq} ${s.gold}`}><Icon name="trophy" /></span><div><b>{w.title}</b><p>{w.detail}</p></div></div>)}</div></div>
      </section>
      <section className={`${s.sec} ${s.two}`} id="court">
        <div className={s.court}>
          <h2>Off the court</h2>
          <p>I managed the University of Moratuwa basketball team from 2022 to 2025, and we won the Sri Lanka University Games in 2025. I also built the live scoreboard we use at tournaments and design the event flyers.</p>
          <div className={s.row}><Link className="btn" href="/projects/basketball-scoreboard">The scoreboard<Icon name="arrow_forward" /></Link><Link className="btn" href="/designs?filter=Flyers">The flyers<Icon name="arrow_forward" /></Link></div>
        </div>
        <HoopGame />
      </section>
      <ContactCard />
    </div>
  );
}
