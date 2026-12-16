import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from '@/lib/site';
import { getContributions, getReleases, getRepos } from '@/lib/github';
import { HoopGame } from '@/components/extras/HoopGame';
import { GitHubTile } from '@/components/extras/GitHubTile';
import { Story } from '@/components/extras/Story';
import { Secrets } from '@/components/extras/Secrets';
import { Reveal } from '@/components/ui/Reveal';
import { IntroTile, type LiveItem } from '@/components/home/IntroTile';
import { ProfileCard } from '@/components/home/ProfileCard';
import { FactStrip, PathTile, WinsTile } from '@/components/home/TopTiles';
import s from '@/components/home/home.module.css';

const DESCRIPTION = 'Sasanka Wakkumbura, software engineer in Sri Lanka: free tools, projects, research and designs, plus what he is building now.';

export const metadata: Metadata = {
  title: 'SAS.GRID.SYS',
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: 'SAS.GRID.SYS', description: DESCRIPTION, type: 'website', url: '/', images: [DEFAULT_OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: 'SAS.GRID.SYS', description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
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
      <Secrets />
    </div>
  );
}
