import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/common/PageHeader';
import { siteConfig } from '@/config/site';
import { WaitlistForm } from '@/features/waitlist/WaitlistForm';

export const metadata: Metadata = {
  title: 'Join the waitlist',
  description: `Be the first to know when ${siteConfig.appName}, the Zakath Online app, opens.`,
};

export default function WaitlistPage() {
  if (!siteConfig.waitlist.projectId) notFound();
  return (
    <>
      <PageHeader
        eyebrow="Coming soon"
        title={`Join the ${siteConfig.appName} waitlist`}
        lead="Hawl keeps your Zakat records from year to year: what you own and owe is pre-filled at each hawl, so you only confirm what changed. Leave your details and we will tell you when it opens."
      />
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <WaitlistForm />
      </div>
    </>
  );
}
