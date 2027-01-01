'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/Button';
import {
  type Consent,
  readConsent,
  saveConsent,
  startVisitCounter,
  subscribeToConsent,
  trackPageView,
} from '@/lib/analytics';

// The server cannot know the choice, so it renders neither the banner nor any analytics.
const useConsent = () =>
  useSyncExternalStore<Consent | null>(subscribeToConsent, readConsent, () => null);

function Choices() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => saveConsent('denied')}>
        Essential only
      </Button>
      <Button onClick={() => saveConsent('granted')}>Accept all</Button>
    </div>
  );
}

/** Asks once, and counts pages only for visitors who accepted. */
export function AnalyticsConsent() {
  const consent = useConsent();
  const pathname = usePathname();

  useEffect(startVisitCounter, []);

  useEffect(() => {
    if (consent === 'granted') trackPageView(pathname);
  }, [consent, pathname]);

  if (consent !== 'unset') return null;
  return (
    <section
      aria-label="Analytics cookies"
      className="sticky bottom-0 z-40 border-t border-emerald-900 bg-ivory"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <p className="max-w-2xl text-sm">
          We count visits without cookies. May we also use Google Analytics cookies to see how
          people find and use the site? Calculator entries are never included. See our{' '}
          <Link className="underline" href="/legal/privacy#analytics">
            privacy policy
          </Link>
          .
        </p>
        <Choices />
      </div>
    </section>
  );
}

const STATUS: Record<Consent, string> = {
  unset: 'You have not chosen yet, so analytics cookies are off.',
  granted: 'You accepted analytics cookies.',
  denied: 'You chose essential only, so analytics cookies are off.',
};

/** Lets visitors change their choice from the privacy policy. */
export function AnalyticsChoice() {
  const consent = useConsent();
  return (
    <div className="space-y-3">
      <p role="status">{consent ? STATUS[consent] : null}</p>
      <Choices />
    </div>
  );
}
