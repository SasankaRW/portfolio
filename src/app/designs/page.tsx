import { pageMeta } from '@/lib/meta';
import { ofKind } from '@/data/items';
import { PageHeader } from '@/components/ui/PageHeader';
import { DesignBrowser } from '@/components/lists/Browsers';

export const metadata = pageMeta('Designs', 'Design work, UI explorations, and visual concepts.', '/designs');

export default function DesignsPage() {
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'Designs' }]} title="Designs" lede="Flyers for basketball events, product labels for Ceylon Spice Hub, and app screens." />
      <DesignBrowser items={ofKind('Design')} />
    </div>
  );
}
