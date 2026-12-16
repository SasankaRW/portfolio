import { pageMeta } from '@/lib/meta';
import { ofKind } from '@/data/items';
import { GITHUB } from '@/data/links';
import { PageHeader } from '@/components/ui/PageHeader';
import { QrQuick } from '@/components/tools/QrQuick';
import { Stats, ToolRow } from '@/components/lists/Lists';
import s from '@/components/lists/lists.module.css';

export const metadata = pageMeta('Tools', 'Free utilities and productivity tools built by Sasanka Wakkumbura.', '/tools');

export default function ToolsPage() {
  const tools = ofKind('Tool');
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'Tools' }]} title="Tools" lede="Free tools I’ve built. Use them right here in your browser, try a demo, or download them for Windows.">
        <Stats items={[{ n: tools.length, label: 'tools' }, { n: 1, label: 'runs in your browser' }, { n: 2, label: 'for Windows' }]} />
      </PageHeader>
      <div className={s.toolsTop}><QrQuick detailsHref="/tools/qr-generator" /></div>
      {tools.filter(t => t.slug !== 'qr-generator').map(t => <ToolRow key={t.slug} item={t} />)}
      <p className={s.more}>More tools are on the way. New releases land on <a href={GITHUB} target="_blank" rel="noopener">GitHub</a> first.</p>
    </div>
  );
}
