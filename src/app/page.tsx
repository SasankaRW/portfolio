import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';
import { getContributions, getReleases, getRepos } from '@/lib/github';
import { HoopGame } from '@/components/extras/HoopGame';
import { GitHubTile } from '@/components/extras/GitHubTile';
import { Story } from '@/components/extras/Story';
import { Secrets } from '@/components/extras/Secrets';
import { Reveal } from '@/components/ui/Reveal';
import { Room } from '@/components/room/Room';
import { IntroTile, type LiveItem } from '@/components/home/IntroTile';
import { ProfileCard } from '@/components/home/ProfileCard';
import { FactStrip, PathTile, WinsTile } from '@/components/home/TopTiles';
import s from '@/components/home/home.module.css';
import x from '@/components/sections/sections.module.css';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { QrQuick } from '@/components/tools/QrQuick';
import { ToolCard } from '@/components/tools/ToolCard';
import { ArgusCard, MiniCard, FollowCard } from '@/components/building/BuildingCards';
import { Spotlight } from '@/components/play/Spotlight';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { Releases, ResearchCards, StackRow, ContactCard } from '@/components/sections/Sections';
import { DesignGrid } from '@/components/sections/DesignGrid';
import { bySlug, ofKind, workItems, type Item } from '@/data/items';

const pick = (slugs: string[]) => slugs.map(sl => bySlug(sl)).filter(Boolean) as Item[];
const SPOT = ['sentinel-resq', 'basketball-scoreboard', 'omniware-web', 'rfid-tracker', 'island-safaris'];

const DESCRIPTION = 'Sasanka Wakkumbura, software engineer in Sri Lanka: free tools, projects, research and designs, plus what he is building now.';

export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: SITE_NAME, description: DESCRIPTION, type: 'website', url: '/', images: [DEFAULT_OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: SITE_NAME, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

export const revalidate = 21600;

export default async function HomePage() {
  const [releases, contributions, repos] = await Promise.all([getReleases(), getContributions(), getRepos()]);
  const latest = releases.find(r => r.item === 'argus');
  const live: LiveItem[] = [
    ...(latest ? [{ text: `${latest.title} released`, href: '/building/argus' }] : []),
    { text: 'Researching DeepLens', href: '/research#deeplens' },
    { text: 'Building Hush for Android', href: '/building/hush' },
    { text: 'Auto typer 0.1.0 for Windows', href: '/tools/auto-typer' },
    { text: `${contributions.total.toLocaleString()} GitHub contributions this year`, href: 'https://github.com/SasankaRW' },
  ];
  return (
    <div className="wrap">
      <Room />
      <Reveal className={s.bento}>
        <IntroTile live={live} />
        <ProfileCard />
        <FactStrip />
        <PathTile />
        <WinsTile />
        <div className={s.hoopCell}><HoopGame /></div>
        <div className={s.ghCell}><GitHubTile contributions={contributions} repos={repos} /></div>
      </Reveal>
      <Story />
      <StackRow />
      <Reveal className={x.sec}>
        <SectionHeader no="01" title="Tools" lede="Free to download, or use right here in your browser." seeAll={{ href: '/tools', count: ofKind('Tool').length }} shape={3} color="var(--onok)" />
        <div className={x.tbento} data-stagger>
          <QrQuick detailsHref="/tools/qr-generator" />
          <div className={x.stackCol}>{pick(['auto-typer', 'whatsapp-bot']).map(t => <ToolCard key={t.slug} item={t} />)}</div>
        </div>
      </Reveal>
      <Reveal className={x.sec}>
        <SectionHeader no="02" title="Building now" lede="What I’m making in my own time. Most of it is already in daily use." seeAll={{ href: '/building', count: ofKind('Building').length }} shape={2} color="var(--onter)" />
        <div className={x.bgrid} data-stagger>
          <ArgusCard item={bySlug('argus')!} />
          {ofKind('Building').filter(b => b.slug !== 'argus').map(b => <MiniCard key={b.slug} item={b} />)}
          <FollowCard />
        </div>
      </Reveal>
      <Reveal className={x.sec}>
        <SectionHeader no="03" title="Projects" lede="Sites, apps and hardware I’ve built for clients and teams. Four of them run right here." seeAll={{ href: '/projects', count: workItems().length }} shape={5} color="var(--peach)" />
        <Spotlight items={pick(SPOT)} />
        <div className={x.grid} data-stagger>{workItems().filter(w => !SPOT.includes(w.slug) || w.slug === 'island-safaris').map(w => <ProjectCard key={w.slug} item={w} />)}</div>
      </Reveal>
      <Reveal className={x.sec}>
        <SectionHeader no="04" title="Releases" lede="Every version I’ve shipped, newest first. Taken from GitHub." shape={4} color="var(--acc)" />
        <Releases releases={releases} />
      </Reveal>
      <Reveal className={x.sec}>
        <SectionHeader no="05" title="Research" lede="Papers and studies, with the full text." seeAll={{ href: '/research', count: ofKind('Research').length }} shape={1} color="var(--acc)" />
        <ResearchCards items={ofKind('Research')} />
      </Reveal>
      <Reveal className={x.sec}>
        <SectionHeader no="06" title="Designs" lede="Flyers, labels and app screens." seeAll={{ href: '/designs', count: ofKind('Design').length }} shape={6} color="var(--sun)" />
        <DesignGrid items={ofKind('Design')} />
      </Reveal>
      <ContactCard />
      <Secrets />
    </div>
  );
}
