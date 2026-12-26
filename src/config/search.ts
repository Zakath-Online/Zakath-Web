import type { Metadata } from 'next';

/**
 * Pages search engines may list. The layout keeps every other page out, so a new page stays
 * hidden until it is added here on purpose.
 *
 * These describe the project and make no religious ruling. The calculator, methodology and
 * learning pages stay out until scholarly review is complete: somebody arriving from a search
 * could take unreviewed wording as guidance for their own Zakat.
 */
export const SEARCH_PAGES = [
  '/',
  '/about',
  '/faq',
  '/contact',
  '/legal/privacy',
  '/legal/terms',
] as const;

export type SearchPage = (typeof SEARCH_PAGES)[number];

/** Metadata that opens one page to search engines, under its one address. */
export function openToSearch(path: SearchPage): Metadata {
  return { alternates: { canonical: path }, robots: { index: true, follow: true } };
}
