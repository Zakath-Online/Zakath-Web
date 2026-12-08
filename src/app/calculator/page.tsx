import type { Metadata } from 'next';
import { CalculatorForm } from '@/components/calculator/CalculatorForm';
import { PageHeader } from '@/components/common/PageHeader';
import { PreviewNotice } from '@/components/common/PreviewNotice';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Zakat calculator (preview)',
  description:
    'Record your assets and liabilities in the Zakath Online calculator preview. Calculations run in your browser.',
};

export default function CalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development preview"
        title="Zakat calculator"
        lead="Record what you own and what you owe. Once a reviewed methodology is available, the same entries will produce a fully explained calculation."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-8">
          <div id="calculator-intro">
            <PreviewNotice />
          </div>
          <CalculatorForm />
        </div>
        <aside
          aria-label="About this calculator"
          className="space-y-6 lg:sticky lg:top-24 lg:self-start"
        >
          <Card>
            <h2 className="text-lg">What is nisab?</h2>
            <p className="mt-2 text-sm text-muted">
              Nisab is the minimum amount of wealth at which Zakat becomes payable. It is linked to
              the value of gold or silver, and scholars differ on which to use. The threshold will
              be calculated from current metal prices and the methodology you choose.
            </p>
          </Card>
          <Card>
            <h2 className="text-lg">What happens to my data?</h2>
            <p className="mt-2 text-sm text-muted">
              Everything runs in your browser. Your entries are not sent to or stored on any server,
              and they are cleared when you leave or reload the page.
            </p>
          </Card>
          <Card>
            <h2 className="text-lg">Not yet available</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
              <li>Reviewed methodologies</li>
              <li>Live gold and silver prices</li>
              <li>Entering amounts in several currencies</li>
              <li>Entering gold or silver by weight</li>
              <li>Saving or printing a calculation</li>
            </ul>
          </Card>
        </aside>
      </div>
    </>
  );
}
