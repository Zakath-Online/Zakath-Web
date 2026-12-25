'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/Button';
import {
  type Consent,
  readConsent,
  saveConsent,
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
        Decline
      </Button>
      <Button variant="secondary" onClick={() => saveConsent('granted')}>
        Accept
      </Button>
    </div>
  );
}

/** Asks once, and counts pages only for visitors who accepted. */
export function AnalyticsConsent() {
  const consent = useConsent();
  const pathname = usePathname();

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
          May we use Google Analytics cookies to count visits? Calculator entries are never
          included. See our{' '}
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
  unset: 'You have not chosen yet, so analytics is off.',
  granted: 'You accepted analytics.',
  denied: 'Analytics is off for you.',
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
