import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { items, bySlug, sectionOf, type Section } from '@/data/items';
import { projects, tools } from '@/data/projects';
import { ItemPage, itemJsonLd } from '@/components/item/ItemPage';
import { DEFAULT_OG_IMAGE, SITE_SHORT } from './site';

/* Shared pieces for /projects/[slug], /tools/[slug] and /building/[slug]. */
export const paramsFor = (section: Section) => items.filter(i => sectionOf(i) === section).map(i => ({ slug: i.slug }));

export function metaFor(section: Section, slug: string, suffix: string): Metadata {
  const item = bySlug(slug);
  if (!item || sectionOf(item) !== section) return { title: 'Not found' };
  const seo = [...projects, ...tools].find(p => p.slug === slug)?.seoMeta;
  const path = `/${section}/${slug}`, title = seo?.title || `${item.name} – ${suffix} · ${SITE_SHORT}`, description = seo?.description || item.summary, image = item.image || DEFAULT_OG_IMAGE;
  return {
    title: { absolute: title }, description, keywords: seo?.keywords || [item.name, suffix.toLowerCase(), 'SasankaRW'], robots: { index: true, follow: true },
    openGraph: { title, description, type: 'website', images: [image], url: path },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    alternates: { canonical: path },
  };
}

export function renderItem(section: Section, slug: string) {
  const item = bySlug(slug);
  if (!item || sectionOf(item) !== section) notFound();
  const related = items.filter(i => sectionOf(i) === section && i.slug !== slug).slice(0, 3);
  return (
    <>
      {itemJsonLd(item, `/${section}/${slug}`).map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />)}
      <ItemPage item={item} related={related} />
    </>
  );
}
