'use client';

import type { CalculatorDraft } from '@/features/calculator/form-state';
import { buildHandoffUrl } from './handoff';

/** Offers to keep these entries in Zakath-App. Shown only when the app URL is configured. */
export function SaveToAccount({ appUrl, draft }: { appUrl: string; draft: CalculatorDraft }) {
  return (
    <div className="mt-6 rounded-card border border-sand bg-white/70 p-6">
      <h2 className="text-xl">Keep these for next year</h2>
      <p className="mt-2 text-sm text-muted">
        With a free account, your entries are stored encrypted and come back pre-filled at your next
        Zakat year, so you only confirm what changed. Nothing is sent until you sign in and confirm.
      </p>
      <a
        href={buildHandoffUrl(appUrl, draft)}
        className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-emerald-900 px-5 py-2.5 text-sm font-semibold text-emerald-900 no-underline hover:bg-emerald-50"
      >
        Save to an account
      </a>
    </div>
  );
}
