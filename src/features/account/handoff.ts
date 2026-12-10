import type { CalculatorDraft } from '@/features/calculator/form-state';
import { normalizeAmount } from '@/features/calculator/form-state';

/**
 * Builds the link that hands calculator entries to Zakath-App. The entries go in the URL
 * fragment, which browsers never send to any server; the app reads it in the browser and
 * saves nothing until the user confirms. Format: base64url JSON, version 1, matching
 * `src/features/import/handoff.ts` in Zakath-App.
 */
export function buildHandoffUrl(appUrl: string, draft: CalculatorDraft): string {
  const entries = (lists: CalculatorDraft['assets'] | CalculatorDraft['liabilities']) =>
    Object.entries(lists).flatMap(([category, list]) =>
      (list ?? []).flatMap((e) => {
        const amount = normalizeAmount(e.amount);
        return amount
          ? [{ category, amount, ...(e.label.trim() ? { label: e.label.trim() } : {}) }]
          : [];
      }),
    );
  const payload = {
    v: 1,
    currency: draft.baseCurrency,
    assets: entries(draft.assets),
    liabilities: entries(draft.liabilities),
  };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  const encoded = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${appUrl.replace(/\/$/, '')}/import#${encoded}`;
}
