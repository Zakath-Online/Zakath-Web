import type { AssetCategory, LiabilityCategory } from '@zakath-online/engine';

export interface EntryDraft {
  key: string;
  label: string;
  amount: string;
}

export type HawlAnswer = '' | 'yes' | 'no' | 'unsure';

export interface CalculatorDraft {
  baseCurrency: string;
  assessmentDate: string;
  assets: Partial<Record<AssetCategory, EntryDraft[]>>;
  liabilities: Partial<Record<LiabilityCategory, EntryDraft[]>>;
  hawl: HawlAnswer;
}

export const emptyDraft = (): CalculatorDraft => ({
  baseCurrency: 'LKR',
  assessmentDate: '',
  assets: {},
  liabilities: {},
  hawl: '',
});

export type FieldErrors = Record<string, string>;

export const fieldId = {
  amount: (kind: 'asset' | 'liability', category: string, key: string) =>
    `${kind}-${category}-${key}-amount`,
  assessmentDate: 'assessment-date',
  assets: 'assets-section',
};

/**
 * Normalises a user-typed amount ("1,250.50", " 300 ") into a plain decimal string.
 * Returns undefined for anything that is not a non-negative decimal with at most 3 decimals.
 * This is input parsing only; all arithmetic happens in Zakath-Engine.
 */
export function normalizeAmount(raw: string): string | undefined {
  const cleaned = raw.replace(/[\s,]/g, '');
  if (!/^\d+(\.\d{1,3})?$/.test(cleaned)) return undefined;
  return cleaned.replace(/^0+(?=\d)/, '');
}

function entries(draft: CalculatorDraft) {
  return [
    ...Object.entries(draft.assets).flatMap(([category, list]) =>
      (list ?? []).map((entry) => ({ kind: 'asset' as const, category, entry })),
    ),
    ...Object.entries(draft.liabilities).flatMap(([category, list]) =>
      (list ?? []).map((entry) => ({ kind: 'liability' as const, category, entry })),
    ),
  ];
}

export function validateDraft(draft: CalculatorDraft): FieldErrors {
  const errors: FieldErrors = {};
  if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.assessmentDate)) {
    errors[fieldId.assessmentDate] = 'Choose the date you are assessing your wealth on.';
  }
  const all = entries(draft);
  if (!all.some((e) => e.kind === 'asset')) {
    errors[fieldId.assets] = 'Add at least one asset to review.';
  }
  for (const { kind, category, entry } of all) {
    if (normalizeAmount(entry.amount) === undefined) {
      errors[fieldId.amount(kind, category, entry.key)] = entry.amount.trim()
        ? 'Enter a positive number, for example 25000 or 1,250.50.'
        : 'Enter an amount, or remove this entry.';
    }
  }
  return errors;
}
