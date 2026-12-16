import { metaFor, renderItem } from '@/lib/itemRoute';

export const metadata = metaFor('tools', 'qr-generator', 'Free Tool');
export default function QrGeneratorPage() { return renderItem('tools', 'qr-generator'); }
