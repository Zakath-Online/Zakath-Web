'use client';

import { useEffect, useRef, useState } from 'react';
import { TextField } from '@/components/forms/TextField';
import { Button } from '@/components/ui/Button';
import type { CategoryInfo } from '@/features/calculator/categories';
import { fieldId, type EntryDraft, type FieldErrors } from '@/features/calculator/form-state';
import type { CalculatorAction } from '@/hooks/use-calculator';

export function EntryList({
  kind,
  info,
  entries,
  currency,
  errors,
  dispatch,
}: {
  kind: 'assets' | 'liabilities';
  info: CategoryInfo<string>;
  entries: EntryDraft[];
  currency: string;
  errors: FieldErrors;
  dispatch: (action: CalculatorAction) => void;
}) {
  const single = kind === 'assets' ? 'asset' : 'liability';
  const legendId = `${kind}-${info.id}-legend`;
  const descriptionId = (key: string) => `${kind}-${info.id}-${key}-label`;

  // Keep keyboard and screen reader focus in a sensible place when rows appear or disappear:
  // a new row receives focus, and removing a row returns focus to this list's Add button.
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const pendingFocus = useRef<'new-row' | 'add-button' | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const count = entries.length;
  const lastKey = entries.at(-1)?.key;
  useEffect(() => {
    if (pendingFocus.current === 'new-row' && lastKey !== undefined) {
      document.getElementById(`${kind}-${info.id}-${lastKey}-label`)?.focus();
    } else if (pendingFocus.current === 'add-button') {
      addButtonRef.current?.focus();
    }
    pendingFocus.current = null;
  }, [count, lastKey, kind, info.id]);

  return (
    <fieldset
      className="rounded-card border border-sand bg-white/60 p-4 sm:p-5"
      aria-labelledby={legendId}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id={legendId} className="font-sans text-base font-semibold text-emerald-900">
            {info.label}
          </h3>
          <p className="mt-0.5 text-sm text-muted">{info.description}</p>
        </div>
        <Button
          variant="secondary"
          className="min-h-9 px-3 py-1.5"
          ref={addButtonRef}
          aria-label={`Add ${info.label} entry`}
          onClick={() => {
            pendingFocus.current = 'new-row';
            setAnnouncement(`${info.label} entry ${count + 1} added.`);
            dispatch({ type: 'add', kind, category: info.id });
          }}
        >
          <span aria-hidden="true">+</span> Add
        </Button>
      </div>

      {entries.length > 0 && (
        <ul className="mt-4 space-y-3">
          {entries.map((entry, index) => {
            const amountId = fieldId.amount(single, info.id, entry.key);
            return (
              <li
                key={entry.key}
                className="grid gap-3 sm:grid-cols-[1fr_12rem_auto] sm:items-start"
              >
                <TextField
                  id={descriptionId(entry.key)}
                  label={`${info.label} ${index + 1}: description (optional)`}
                  hideLabel
                  placeholder={info.example}
                  value={entry.label}
                  maxLength={80}
                  autoComplete="off"
                  onChange={(e) =>
                    dispatch({
                      type: 'update',
                      kind,
                      category: info.id,
                      key: entry.key,
                      patch: { label: e.target.value },
                    })
                  }
                />
                <TextField
                  id={amountId}
                  label={`${info.label} ${index + 1}: amount in ${currency}`}
                  hideLabel
                  prefix={currency}
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0.00"
                  value={entry.amount}
                  error={errors[amountId]}
                  onChange={(e) =>
                    dispatch({
                      type: 'update',
                      kind,
                      category: info.id,
                      key: entry.key,
                      patch: { amount: e.target.value },
                    })
                  }
                />
                <Button
                  variant="ghost"
                  className="min-h-11 px-3"
                  aria-label={`Remove ${info.label} entry ${index + 1}`}
                  onClick={() => {
                    pendingFocus.current = 'add-button';
                    setAnnouncement(`${info.label} entry ${index + 1} removed.`);
                    dispatch({ type: 'remove', kind, category: info.id, key: entry.key });
                  }}
                >
                  Remove
                </Button>
              </li>
            );
          })}
        </ul>
      )}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </fieldset>
  );
}
