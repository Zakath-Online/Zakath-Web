import type { Metadata } from 'next';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { siteConfig } from '@/config/site';
import { OPEN_QUESTIONS, methodologyOverview } from '@/features/methodology/status';

export const metadata: Metadata = {
  title: 'Methodology',
  description:
    'How Zakath Online documents, reviews and applies Zakat calculation methodologies, and what is still awaiting review.',
};

export default function MethodologyPage() {
  const overview = methodologyOverview();
  return (
    <>
      <PageHeader
        eyebrow="Methodology"
        title="How we approach Zakat calculation"
        lead="The calculator has no rules of its own. It follows written methodologies that are reviewed in the open before anyone relies on them."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="prose-zo">
          <h2>Separating calculation from rulings</h2>
          <p>
            Our calculation engine handles arithmetic, currency conversion and record-keeping. Every
            decision that depends on a religious ruling comes from a methodology document, never
            from the code. That includes which assets are counted, which debts may be deducted, the
            nisab threshold and how the Zakat year is treated.
          </p>
          <p>
            If a methodology does not settle a question, the calculator stops and says so. It never
            fills the gap with a default.
          </p>

          <h2>How a methodology is reviewed</h2>
          <ol>
            <li>
              <strong>Proposed:</strong> a methodology is written up with its sources, assumptions
              and the points where scholars differ.
            </li>
            <li>
              <strong>Under review:</strong> qualified reviewers examine it, and the discussion is
              recorded.
            </li>
            <li>
              <strong>Approved:</strong> only after a documented review. Reviewers are named where
              they have agreed to it.
            </li>
            <li>
              <strong>Deprecated:</strong> replaced or withdrawn, but kept so past results can be
              explained.
            </li>
          </ol>
          <p>
            The full process is published in the{' '}
            <a href={siteConfig.links.reviewProcess}>Zakath-Methodologies repository</a>.
          </p>

          <h2>Questions awaiting scholarly review</h2>
          <p>The calculator will not make assumptions about any of the following:</p>
          <ul>
            {OPEN_QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>

          <h2>What every result will show</h2>
          <ul>
            <li>The methodology identifier, version and review status.</li>
            <li>Every price and exchange rate used, with its date and source.</li>
            <li>How each of your entries was treated.</li>
            <li>The rounding rule applied.</li>
          </ul>
        </div>
        <aside
          className="space-y-6 lg:sticky lg:top-24 lg:self-start"
          aria-label="Methodology status"
        >
          <Card>
            <h2 className="text-lg">Current status</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt>Methodologies available</dt>
                <dd className="font-semibold">{overview.total}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Approved</dt>
                <dd className="font-semibold">{overview.approved}</dd>
              </div>
            </dl>
            <p className="mt-4">
              <Badge tone="review">Awaiting first review</Badge>
            </p>
          </Card>
          <Card>
            <h2 className="text-lg">Are you a scholar or researcher?</h2>
            <p className="mt-2 text-sm text-muted">
              We would value your help reviewing or proposing methodology documents.
            </p>
            <p className="mt-3 text-sm">
              <a
                href={siteConfig.links.methodologies}
                className="font-semibold text-emerald-800 underline"
              >
                Visit Zakath-Methodologies
              </a>
            </p>
          </Card>
        </aside>
      </div>
    </>
  );
}
