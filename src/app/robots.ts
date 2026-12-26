import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

/** Everything may be read: hidden pages say "noindex", which only works if they can be read. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteConfig.url).href,
  };
}
