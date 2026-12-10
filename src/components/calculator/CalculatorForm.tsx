'use client';

import { TextField, inputClass } from '@/components/forms/TextField';
import { Button } from '@/components/ui/Button';
import {
  ASSET_CATEGORY_INFO,
  LIABILITY_CATEGORY_INFO,
  SUPPORTED_CURRENCIES,
} from '@/features/calculator/categories';
import { fieldId, type HawlAnswer } from '@/features/calculator/form-state';
import { useCalculator } from '@/hooks/use-calculator';
import { engineCalculationService } from '@/services/calculation-service';
import { EntryList } from './EntryList';
import { ResultPanel } from './ResultPanel';
import { siteConfig } from '@/config/site';
import { SaveToAccount } from '@/features/account/SaveToAccount';

const HAWL_OPTIONS: { value: Exclude<HawlAnswer, ''>; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'unsure', label: "I'm not sure" },
];

function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function CalculatorForm() {
  const { draft, dispatch, errors, status, response, submit, errorSummaryRef, resultRef } =
    useCalculator(engineCalculationService);
  const methodologies = engineCalculationService.listMethodologies();
  const errorList = Object.entries(errors);

  return (
    <div className="space-y-10">
      <form
        noValidate
        aria-describedby="calculator-intro"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
        className="space-y-10"
      >
        {status === 'invalid' && errorList.length > 0 && (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            aria-labelledby="error-summary-heading"
            className="rounded-lg border-2 border-danger bg-danger-bg p-4 outline-none"
          >
            <h2
              id="error-summary-heading"
              className="font-sans text-base font-semibold text-danger"
            >
              Please fix{' '}
              {errorList.length === 1 ? 'this problem' : `these ${errorList.length} problems`}
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {errorList.map(([id, message]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-danger underline">
                    {message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <section aria-labelledby="basics-heading" className="space-y-5">
          <h2 id="basics-heading" className="text-2xl">
            1. The basics
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="base-currency" className="block text-sm font-medium">
                Currency
              </label>
              <p id="base-currency-description" className="mt-1 text-sm text-muted">
                Enter every amount in this currency. Multi-currency entry is planned.
              </p>
              <select
                id="base-currency"
                aria-describedby="base-currency-description"
                className={`${inputClass} mt-1.5`}
                value={draft.baseCurrency}
                onChange={(e) =>
                  dispatch({ type: 'set', field: 'baseCurrency', value: e.target.value })
                }
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <TextField
                id={fieldId.assessmentDate}
                label="Assessment date"
                description="The date on which you are valuing your wealth."
                type="date"
                value={draft.assessmentDate}
                error={errors[fieldId.assessmentDate]}
                onChange={(e) =>
                  dispatch({ type: 'set', field: 'assessmentDate', value: e.target.value })
                }
              />
              <button
                type="button"
                className="mt-1.5 text-sm font-medium text-emerald-700 underline hover:text-emerald-900"
                onClick={() =>
                  dispatch({ type: 'set', field: 'assessmentDate', value: todayIso() })
                }
              >
                Use today&apos;s date
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="methodology" className="block text-sm font-medium">
              Methodology
            </label>
            <p id="methodology-description" className="mt-1 text-sm text-muted">
              {methodologies.length === 0
                ? 'No methodology has completed scholarly review yet, so none can be selected.'
                : 'The reviewed methodology the calculation will follow.'}
            </p>
            <select
              id="methodology"
              aria-describedby="methodology-description"
              disabled={methodologies.length === 0}
              className={`${inputClass} mt-1.5 sm:max-w-md`}
            >
              {methodologies.length === 0 ? (
                <option>None available yet</option>
              ) : (
                methodologies.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title} (v{m.version})
                  </option>
                ))
              )}
            </select>
          </div>
        </section>

        <section aria-labelledby="assets-heading" className="space-y-4">
          <h2 id="assets-heading" className="text-2xl">
            2. What you own
          </h2>
          <p className="text-muted">
            Add the assets that apply to you. Leave out anything that doesn&apos;t. Enter current
            market values.
          </p>
          {errors[fieldId.assets] && (
            <p id={fieldId.assets} tabIndex={-1} className="text-sm font-medium text-danger">
              {errors[fieldId.assets]}
            </p>
          )}
          {ASSET_CATEGORY_INFO.map((info) => (
            <EntryList
              key={info.id}
              kind="assets"
              info={info}
              entries={draft.assets[info.id] ?? []}
              currency={draft.baseCurrency}
              errors={errors}
              dispatch={dispatch}
            />
          ))}
        </section>

        <section aria-labelledby="liabilities-heading" className="space-y-4">
          <h2 id="liabilities-heading" className="text-2xl">
            3. What you owe
          </h2>
          <p className="text-muted">
            Record debts and bills. Which of these may be deducted, and by how much, depends on the
            methodology. The calculator will never assume a debt is deductible.
          </p>
          {LIABILITY_CATEGORY_INFO.map((info) => (
            <EntryList
              key={info.id}
              kind="liabilities"
              info={info}
              entries={draft.liabilities[info.id] ?? []}
              currency={draft.baseCurrency}
              errors={errors}
              dispatch={dispatch}
            />
          ))}
        </section>

        <section aria-labelledby="hawl-heading" className="space-y-4">
          <h2 id="hawl-heading" className="text-2xl">
            4. Your Zakat year
          </h2>
          <fieldset aria-describedby="hawl-description">
            <legend className="text-sm font-medium">
              Has a full Zakat year (hawl) passed since your wealth first reached the nisab?
            </legend>
            <p id="hawl-description" className="mt-1 text-sm text-muted">
              How the hawl is counted is one of the questions awaiting scholarly review. If you are
              unsure, choose &ldquo;I&apos;m not sure&rdquo;.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {HAWL_OPTIONS.map((o) => (
                <label
                  key={o.value}
                  className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-sand bg-white px-4 has-[:checked]:border-emerald-700 has-[:checked]:bg-emerald-50"
                >
                  <input
                    type="radio"
                    name="hawl"
                    value={o.value}
                    checked={draft.hawl === o.value}
                    onChange={() => dispatch({ type: 'setHawl', value: o.value })}
                    className="h-4 w-4 accent-emerald-800"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <div className="flex flex-wrap items-center gap-4 border-t border-sand pt-6">
          <Button type="submit" disabled={status === 'submitting'} aria-describedby="submit-note">
            {status === 'submitting' ? 'Reviewing…' : 'Review my entries'}
          </Button>
          <p id="submit-note" className="text-sm text-muted">
            Your entries stay in this browser. Nothing is sent or stored.
          </p>
        </div>
      </form>

      <div aria-live="polite">
        {status === 'error' && (
          <p role="alert" className="rounded-lg bg-danger-bg p-4 text-sm text-danger">
            Something went wrong while reviewing your entries. Please try again. If it keeps
            happening, report it on GitHub.
          </p>
        )}
        {status === 'done' && response && <ResultPanel response={response} panelRef={resultRef} />}
        {status === 'done' && response && siteConfig.appUrl && (
          <SaveToAccount appUrl={siteConfig.appUrl} draft={draft} />
        )}
      </div>
    </div>
  );
}
