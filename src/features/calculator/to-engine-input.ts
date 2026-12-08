import type {
  AssetCategory,
  AssetEntry,
  CalculationInput,
  LiabilityCategory,
  LiabilityEntry,
} from '@zakath-online/engine';
import { normalizeAmount, type CalculatorDraft } from './form-state';

/**
 * Maps a validated draft to the engine's input contract. Pure data mapping: no
 * arithmetic, no religious assumptions. Call only after validateDraft returns no errors.
 */
export function toEngineInput(draft: CalculatorDraft): CalculationInput {
  const currency = draft.baseCurrency;

  const assets: AssetEntry[] = Object.entries(draft.assets).flatMap(([category, list]) =>
    (list ?? []).map((e) => ({
      id: `${category}:${e.key}`,
      category: category as AssetCategory,
      ...(e.label.trim() ? { label: e.label.trim() } : {}),
      value: { amount: normalizeAmount(e.amount) ?? '0', currency },
    })),
  );

  const liabilities: LiabilityEntry[] = Object.entries(draft.liabilities).flatMap(
    ([category, list]) =>
      (list ?? []).map((e) => ({
        id: `${category}:${e.key}`,
        category: category as LiabilityCategory,
        ...(e.label.trim() ? { label: e.label.trim() } : {}),
        value: { amount: normalizeAmount(e.amount) ?? '0', currency },
      })),
  );

  return {
    assessmentDate: draft.assessmentDate,
    baseCurrency: currency,
    assets,
    liabilities,
    // "Not sure" is passed as undeclared: the engine will report that hawl is needed.
    ...(draft.hawl === 'yes' || draft.hawl === 'no'
      ? { hawl: { userAttestsComplete: draft.hawl === 'yes' } }
      : {}),
  };
}
