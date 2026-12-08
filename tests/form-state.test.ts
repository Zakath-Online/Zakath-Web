import { describe, expect, it } from 'vitest';
import {
  emptyDraft,
  fieldId,
  normalizeAmount,
  validateDraft,
  type CalculatorDraft,
} from '@/features/calculator/form-state';
import { toEngineInput } from '@/features/calculator/to-engine-input';

const draft = (patch: Partial<CalculatorDraft> = {}): CalculatorDraft => ({
  ...emptyDraft(),
  assessmentDate: '2026-03-01',
  assets: { cash_and_savings: [{ key: '1', label: ' Savings ', amount: '1,250.50' }] },
  ...patch,
});

describe('normalizeAmount', () => {
  it.each([
    ['1,250.50', '1250.50'],
    [' 300 ', '300'],
    ['007', '7'],
    ['0.5', '0.5'],
  ])('normalises %j', (raw, expected) => {
    expect(normalizeAmount(raw)).toBe(expected);
  });

  it.each(['', '-5', 'abc', '1.2345', '1e5', '.5'])('rejects %j', (raw) => {
    expect(normalizeAmount(raw)).toBeUndefined();
  });
});

describe('validateDraft', () => {
  it('accepts a complete draft', () => {
    expect(validateDraft(draft())).toEqual({});
  });

  it('requires a date and at least one asset', () => {
    const errors = validateDraft({ ...emptyDraft() });
    expect(Object.keys(errors)).toEqual([fieldId.assessmentDate, fieldId.assets]);
  });

  it('flags invalid amounts by field id', () => {
    const errors = validateDraft(
      draft({ liabilities: { debt_due_now: [{ key: '2', label: '', amount: 'ten' }] } }),
    );
    expect(errors[fieldId.amount('liability', 'debt_due_now', '2')]).toMatch(/positive number/);
  });
});

describe('toEngineInput', () => {
  it('maps the draft to the engine contract without arithmetic', () => {
    expect(toEngineInput(draft({ hawl: 'yes' }))).toEqual({
      assessmentDate: '2026-03-01',
      baseCurrency: 'LKR',
      assets: [
        {
          id: 'cash_and_savings:1',
          category: 'cash_and_savings',
          label: 'Savings',
          value: { amount: '1250.50', currency: 'LKR' },
        },
      ],
      liabilities: [],
      hawl: { userAttestsComplete: true },
    });
  });

  it('leaves hawl undeclared when the user is unsure', () => {
    expect(toEngineInput(draft({ hawl: 'unsure' })).hawl).toBeUndefined();
  });
});
