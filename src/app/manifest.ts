import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Zakath',
    description: siteConfig.description,
    lang: siteConfig.locale,
    dir: 'ltr',
    start_url: '/',
    display: 'standalone',
    background_color: '#f3f6f4',
    theme_color: '#003524',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
