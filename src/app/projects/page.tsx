import { pageMeta } from '@/lib/meta';
import { workItems } from '@/data/items';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProjectBrowser } from '@/components/lists/Browsers';

export const metadata = pageMeta('Projects', 'Selected software projects including web apps, tools, and systems engineering work.', '/projects');

export default function ProjectsPage() {
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'Projects' }]} title="Projects" lede="Sites, apps and hardware I’ve built for clients and teams. Four of them run right on this site." />
      <ProjectBrowser items={workItems()} />
    </div>
  );
}
