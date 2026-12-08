'use client';

import { useCallback, useReducer, useRef, useState } from 'react';
import {
  emptyDraft,
  validateDraft,
  type CalculatorDraft,
  type EntryDraft,
  type FieldErrors,
  type HawlAnswer,
} from '@/features/calculator/form-state';
import { toEngineInput } from '@/features/calculator/to-engine-input';
import type { CalculationResponse, CalculationService } from '@/services/calculation-service';

type Kind = 'assets' | 'liabilities';

export type CalculatorAction =
  | { type: 'set'; field: 'baseCurrency' | 'assessmentDate'; value: string }
  | { type: 'setHawl'; value: HawlAnswer }
  | { type: 'add'; kind: Kind; category: string }
  | { type: 'update'; kind: Kind; category: string; key: string; patch: Partial<EntryDraft> }
  | { type: 'remove'; kind: Kind; category: string; key: string };

interface State {
  draft: CalculatorDraft;
  nextKey: number;
}

function listOf(draft: CalculatorDraft, kind: Kind, category: string): EntryDraft[] {
  return (draft[kind] as Record<string, EntryDraft[] | undefined>)[category] ?? [];
}

function withList(state: State, kind: Kind, category: string, list: EntryDraft[]): State {
  return {
    ...state,
    draft: { ...state.draft, [kind]: { ...state.draft[kind], [category]: list } },
  };
}

function reducer(state: State, action: CalculatorAction): State {
  switch (action.type) {
    case 'set':
      return { ...state, draft: { ...state.draft, [action.field]: action.value } };
    case 'setHawl':
      return { ...state, draft: { ...state.draft, hawl: action.value } };
    case 'add':
      return {
        ...withList(state, action.kind, action.category, [
          ...listOf(state.draft, action.kind, action.category),
          { key: String(state.nextKey), label: '', amount: '' },
        ]),
        nextKey: state.nextKey + 1,
      };
    case 'update':
      return withList(
        state,
        action.kind,
        action.category,
        listOf(state.draft, action.kind, action.category).map((e) =>
          e.key === action.key ? { ...e, ...action.patch } : e,
        ),
      );
    case 'remove':
      return withList(
        state,
        action.kind,
        action.category,
        listOf(state.draft, action.kind, action.category).filter((e) => e.key !== action.key),
      );
  }
}

export type SubmitStatus = 'idle' | 'invalid' | 'submitting' | 'done' | 'error';

export function useCalculator(service: CalculationService) {
  const [state, rawDispatch] = useReducer(reducer, undefined, () => ({
    draft: emptyDraft(),
    nextKey: 1,
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [response, setResponse] = useState<CalculationResponse | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const dispatch = useCallback((action: CalculatorAction) => {
    rawDispatch(action);
    // Any edit makes a previous review out of date.
    setResponse(null);
    setStatus((s) => (s === 'done' ? 'idle' : s));
  }, []);

  const submit = useCallback(async () => {
    const found = validateDraft(state.draft);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('invalid');
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setStatus('submitting');
    try {
      setResponse(await service.calculate({ input: toEngineInput(state.draft) }));
      setStatus('done');
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch {
      setStatus('error');
    }
  }, [service, state.draft]);

  return {
    draft: state.draft,
    dispatch,
    errors,
    status,
    response,
    submit,
    errorSummaryRef,
    resultRef,
  };
}
