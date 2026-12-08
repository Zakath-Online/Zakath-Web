import { describe, expect, it } from 'vitest';
import manifest from '@/app/manifest';

describe('web app manifest', () => {
  it('declares British English, left to right', () => {
    expect(manifest()).toMatchObject({ lang: 'en-GB', dir: 'ltr' });
  });

  it('lists both PWA icon sizes', () => {
    expect(manifest().icons?.map((i) => i.sizes)).toEqual(['192x192', '512x512']);
  });
});
