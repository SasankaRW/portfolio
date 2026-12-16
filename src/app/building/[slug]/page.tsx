import { paramsFor, metaFor, renderItem } from '@/lib/itemRoute';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('building');
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return metaFor('building', (await params).slug, 'Building now'); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return renderItem('building', (await params).slug); }
