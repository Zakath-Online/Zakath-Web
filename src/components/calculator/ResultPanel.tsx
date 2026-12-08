import type { RefObject } from 'react';
import { Card } from '@/components/ui/Card';
import { categoryLabel } from '@/features/calculator/categories';
import { describeIssue } from '@/features/calculator/issue-messages';
import { formatMoney } from '@/lib/format';
import type { CalculationResponse } from '@/services/calculation-service';

export function ResultPanel({
  response,
  panelRef,
}: {
  response: CalculationResponse;
  panelRef: RefObject<HTMLDivElement | null>;
}) {
  const { result, summaries } = response;
  const currency = result.baseCurrency;
  const assets = summaries.filter((s) => s.kind === 'asset');
  const liabilities = summaries.filter((s) => s.kind === 'liability');
  const computed = result.status === 'computed' || result.status === 'below_nisab';

  return (
    <div ref={panelRef} tabIndex={-1} aria-labelledby="result-heading" className="outline-none">
      <Card className="border-emerald-200 bg-white">
        <h2 id="result-heading" className="text-2xl">
          {computed ? 'Calculation result' : 'Your entries are recorded'}
        </h2>

        {!computed && (
          <p className="mt-3 text-muted">
            A Zakat amount <strong className="text-ink">cannot be calculated yet</strong>. Below is
            a summary of what you entered, totalled by the Zakath engine. Nothing has been saved or
            sent anywhere.
          </p>
        )}

        {computed && !result.authoritative && (
          <p role="note" className="mt-3 rounded-md bg-cream px-3 py-2 text-sm text-gold-700">
            This result uses a methodology that has not completed scholarly review. It is for
            testing only and is not a religious ruling.
          </p>
        )}

        {computed && result.totals.zakatDue !== undefined && (
          <p className="mt-4 text-3xl font-semibold text-emerald-900">
            {formatMoney(result.totals.zakatDue, currency)}
          </p>
        )}

        <SummaryTable caption="Assets you entered" rows={assets} currency={currency} />
        {liabilities.length > 0 && (
          <SummaryTable caption="Liabilities you entered" rows={liabilities} currency={currency} />
        )}
        {result.totals.grossAssets !== undefined && (
          <p className="mt-4 flex justify-between border-t border-sand pt-3 font-semibold">
            <span>Total assets entered</span>
            <span>{formatMoney(result.totals.grossAssets, currency)}</span>
          </p>
        )}

        {result.issues.length > 0 && (
          <div className="mt-6">
            <h3 className="font-sans text-base font-semibold text-emerald-900">
              What a full calculation still needs
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
              {[...new Set(result.issues.map(describeIssue))].map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        )}

        <dl className="mt-6 grid gap-x-6 gap-y-1 border-t border-sand pt-4 text-xs text-muted sm:grid-cols-2">
          <div>
            <dt className="inline font-medium">Methodology: </dt>
            <dd className="inline">
              {result.methodology
                ? `${result.methodology.id} v${result.methodology.version} (${result.methodology.status})`
                : 'None. No methodology has completed review.'}
            </dd>
          </div>
          <div>
            <dt className="inline font-medium">Engine version: </dt>
            <dd className="inline">{result.engineVersion}</dd>
          </div>
          <div>
            <dt className="inline font-medium">Assessment date: </dt>
            <dd className="inline">{result.assessmentDate}</dd>
          </div>
          <div>
            <dt className="inline font-medium">Status: </dt>
            <dd className="inline">{result.status.replaceAll('_', ' ')}</dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}

function SummaryTable({
  caption,
  rows,
  currency,
}: {
  caption: string;
  rows: CalculationResponse['summaries'];
  currency: string;
}) {
  return (
    <table className="mt-6 w-full text-left text-sm">
      <caption className="mb-2 text-left font-semibold text-emerald-900">{caption}</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Category</th>
          <th scope="col">Entries</th>
          <th scope="col">Total</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.category} className="border-t border-sand/70">
            <th scope="row" className="py-2 font-normal">
              {categoryLabel(row.category)}
            </th>
            <td className="py-2 text-muted">
              {row.entries} {row.entries === 1 ? 'entry' : 'entries'}
            </td>
            <td className="py-2 text-right font-medium tabular-nums">
              {row.converted !== undefined ? formatMoney(row.converted, currency) : 'Unavailable'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
