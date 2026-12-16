import { pageMeta } from '@/lib/meta';
import { PageHeader } from '@/components/ui/PageHeader';
import { ContactForm } from '@/components/about/ContactForm';
import { Icon } from '@/components/ui/Icon';
import { GITHUB, LINKEDIN, RESUME } from '@/data/links';
import s from '@/components/about/about.module.css';

export const metadata = pageMeta('Contact', 'Get in touch for collaboration, freelance work, or project inquiries.', '/contact');

export default function ContactPage() {
  return (
    <div className="wrap">
      <PageHeader crumbs={[{ label: 'Contact' }]} title="Say hello" lede="Tell me what you’re working on, or ask about anything on this site." />
      <div className={s.contact}>
        <div className={s.card}><ContactForm /></div>
        <div className={s.links}>
          <a href={LINKEDIN} target="_blank" rel="noopener"><Icon name="person" /><span><b>LinkedIn</b>sasankaravindu</span></a>
          <a href={GITHUB} target="_blank" rel="noopener"><Icon name="code" /><span><b>GitHub</b>SasankaRW</span></a>
          <a href={RESUME} target="_blank" rel="noopener"><Icon name="description" /><span><b>Resume</b>PDF</span></a>
        </div>
      </div>
    </div>
  );
}
