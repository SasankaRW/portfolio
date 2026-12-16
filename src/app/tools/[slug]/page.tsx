import { paramsFor, metaFor, renderItem } from '@/lib/itemRoute';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('tools');
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return metaFor('tools', (await params).slug, 'Free Tool'); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return renderItem('tools', (await params).slug); }
