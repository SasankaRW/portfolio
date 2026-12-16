import { paramsFor, metaFor, renderItem } from '@/lib/itemRoute';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('projects');
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return metaFor('projects', (await params).slug, 'Project'); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return renderItem('projects', (await params).slug); }
