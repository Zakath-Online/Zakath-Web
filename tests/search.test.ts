import { describe, expect, it, vi } from 'vitest';
import { SEARCH_PAGES } from '@/config/search';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';

vi.mock('next/font/google', () => ({
  Inter: () => ({ variable: '' }),
  Source_Serif_4: () => ({ variable: '' }),
}));

const OPEN = {
  '/': () => import('@/app/page'),
  '/about': () => import('@/app/about/page'),
  '/faq': () => import('@/app/faq/page'),
  '/contact': () => import('@/app/contact/page'),
  '/legal/privacy': () => import('@/app/legal/privacy/page'),
  '/legal/terms': () => import('@/app/legal/terms/page'),
};

const HIDDEN = {
  '/calculator': () => import('@/app/calculator/page'),
  '/methodology': () => import('@/app/methodology/page'),
  '/learn': () => import('@/app/learn/page'),
};

describe('search engines', () => {
  it('may list the pages about the project, each under one address', async () => {
    expect(Object.keys(OPEN).sort()).toEqual([...SEARCH_PAGES].sort());
    for (const [path, load] of Object.entries(OPEN)) {
      const { metadata } = await load();
      expect(metadata.robots, path).toEqual({ index: true, follow: true });
      expect(metadata.alternates?.canonical, path).toBe(path);
    }
  });

  it('are kept out of everything else until scholarly review is complete', async () => {
    const { metadata } = await import('@/app/layout');
    expect(metadata.robots).toEqual({ index: false, follow: false });
    for (const [path, load] of Object.entries(HIDDEN)) {
      const page = await load();
      expect(page.metadata.robots, path).toBeUndefined();
      expect(sitemap().map((entry) => new URL(entry.url).pathname)).not.toContain(path);
    }
  });

  it('are told where the sitemap is', () => {
    expect(robots().sitemap).toMatch(/^https:\/\/.+\/sitemap\.xml$/);
  });
});
