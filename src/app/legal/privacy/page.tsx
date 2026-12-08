import type { Metadata } from 'next';
import Link from 'next/link';
import { DraftLegalNotice } from '@/components/common/DraftLegalNotice';
import { PageHeader } from '@/components/common/PageHeader';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Zakath Online handles your information.',
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <DraftLegalNotice />
        <div className="prose-zo">
          <h2>Summary</h2>
          <p>
            We collect as little as possible. In the current preview, the information you enter in
            the calculator never leaves your device.
          </p>

          <h2>Calculator entries</h2>
          <p>
            Amounts and descriptions you enter are processed by code running in your browser. They
            are not sent to our servers, not stored by us and not shared with anyone. They are
            discarded when you reload or leave the page.
          </p>

          <h2>Accounts</h2>
          <p>The preview has no accounts, sign-in or saved calculations.</p>

          <h2>Cookies, analytics and tracking</h2>
          <p>
            The preview sets no cookies and uses no analytics or advertising trackers. If this ever
            changes, this policy will be updated first, and any non-essential tracking will require
            your consent.
          </p>

          <h2>Hosting and server logs</h2>
          <p>
            Any hosting provider we use may keep standard technical logs, such as IP addresses and
            requested pages, for security and reliability. This section will name the provider and
            its retention period before public launch.
          </p>

          <h2>Fonts and third-party requests</h2>
          <p>
            Fonts are served from our own site. Your browser does not contact third-party font
            services.
          </p>

          <h2>Questions</h2>
          <p>
            See our <Link href="/contact">contact page</Link>, or read the source code on{' '}
            <a href={siteConfig.links.web}>GitHub</a>.
          </p>
        </div>
      </div>
    </>
  );
}
