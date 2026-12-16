import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from './site';

/* The same title, description, canonical, Open Graph and Twitter shape every page already used. */
export function pageMeta(title: string, description: string, path: string, image: string = DEFAULT_OG_IMAGE): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, type: 'website', url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
