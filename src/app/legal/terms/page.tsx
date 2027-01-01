import type { Metadata } from 'next';
import { DraftLegalNotice } from '@/components/common/DraftLegalNotice';
import { PageHeader } from '@/components/common/PageHeader';
import { siteConfig } from '@/config/site';
import { openToSearch } from '@/config/search';

export const metadata: Metadata = {
  ...openToSearch('/legal/terms'),
  title: 'Terms of use',
  description:
    'The terms for using the Zakath Online website and the preview of its Zakath calculator.',
};

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of use" />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <DraftLegalNotice />
        <div className="prose-zo">
          <h2>Not religious or financial advice</h2>
          <p>
            Zakath Online provides educational information and calculation tools. Nothing on this
            site is a religious ruling (fatwa), or financial, legal or tax advice. For decisions
            about your own Zakat, consult a qualified scholar.
          </p>

          <h2>Development preview</h2>
          <p>
            The calculator is under active development and does not yet produce a Zakat amount.
            Features, wording and results may change without notice.
          </p>

          <h2>No warranty</h2>
          <p>
            The site and software are provided &ldquo;as is&rdquo;, without warranties of any kind,
            as set out in the open-source licences that apply to them.
          </p>

          <h2>Open-source licences</h2>
          <p>
            Source code is licensed under the Apache License 2.0. Original written content is
            licensed under Creative Commons Attribution 4.0 International (CC BY 4.0), unless stated
            otherwise. Quoted religious texts and third-party material remain under their own terms.
            See the repositories on <a href={siteConfig.links.github}>GitHub</a>.
          </p>

          <h2>Acceptable use</h2>
          <p>
            Please don&apos;t attempt to disrupt the service, probe it for vulnerabilities outside
            our responsible disclosure process, or misrepresent results from this site as approved
            rulings.
          </p>
        </div>
      </div>
    </>
  );
}
