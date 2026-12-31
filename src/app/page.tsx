import type { Metadata } from 'next';
import { Desk } from '@/components/desk/Desk';
import { deskData } from '@/components/desk/deskData';
import { deskHtml } from '@/components/desk/deskHtml';
import { getContributions, getReleases } from '@/lib/github';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';

const DESCRIPTION = 'Sasanka Ravindu Wakkumbura, software engineer in Sri Lanka. A terminal you can type at or just click: projects, free tools, research, designs and small demos that run in your browser.';

export const metadata: Metadata = {
  title: { absolute: SITE_NAME },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: SITE_NAME, description: DESCRIPTION, type: 'website', url: '/', images: [DEFAULT_OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: SITE_NAME, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

export const revalidate = 21600;

export default async function HomePage() {
  const [contributions, releases] = await Promise.all([getContributions(), getReleases()]);
  const data = deskData(contributions, releases);
  return <Desk data={data} html={deskHtml(data)} />;
}
