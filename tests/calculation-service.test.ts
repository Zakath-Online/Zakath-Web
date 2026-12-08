import { describe, expect, it } from 'vitest';
import { engineCalculationService } from '@/services/calculation-service';

describe('engineCalculationService', () => {
  it('exposes no methodology until one is reviewed in zakath-engine', () => {
    expect(engineCalculationService.listMethodologies()).toEqual([]);
  });

  it('delegates to the engine and returns a blocked, non-authoritative result', async () => {
    const { result, summaries } = await engineCalculationService.calculate({
      input: {
        assessmentDate: '2026-03-01',
        baseCurrency: 'LKR',
        assets: [
          { id: 'a', category: 'cash_and_savings', value: { amount: '100.10', currency: 'LKR' } },
          { id: 'b', category: 'cash_and_savings', value: { amount: '0.20', currency: 'LKR' } },
        ],
        liabilities: [],
      },
    });
    expect(result.status).toBe('blocked');
    expect(result.authoritative).toBe(false);
    expect(result.issues.map((i) => i.code)).toContain('METHODOLOGY_NOT_SELECTED');
    expect(result.totals.grossAssets).toBe('100.30');
    expect(summaries).toEqual([
      { kind: 'asset', category: 'cash_and_savings', entries: 2, converted: '100.3' },
    ]);
  });
});
