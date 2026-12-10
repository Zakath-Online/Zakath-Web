import { describe, expect, it } from 'vitest';
import { buildHandoffUrl } from '@/features/account/handoff';
import { emptyDraft } from '@/features/calculator/form-state';

function decode(url: string) {
  const encoded = url.split('#')[1] ?? '';
  const normalised = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(normalised + '='.repeat((4 - (normalised.length % 4)) % 4));
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0))));
}

describe('buildHandoffUrl', () => {
  const draft = {
    ...emptyDraft(),
    baseCurrency: 'GBP',
    assets: {
      cash_and_savings: [
        { key: 'a', label: ' Savings ', amount: '1,200' },
        { key: 'b', label: '', amount: 'oops' },
      ],
    },
    liabilities: { debt_due_now: [{ key: 'c', label: '', amount: '300' }] },
  };

  it('puts the entries in the fragment of the import page', () => {
    const url = buildHandoffUrl('https://app.zakath.online/', draft);
    expect(url.startsWith('https://app.zakath.online/import#')).toBe(true);
    expect(url.split('#')[0]).not.toContain('1200');
    expect(decode(url)).toEqual({
      v: 1,
      currency: 'GBP',
      assets: [{ category: 'cash_and_savings', amount: '1200', label: 'Savings' }],
      liabilities: [{ category: 'debt_due_now', amount: '300' }],
    });
  });
});
