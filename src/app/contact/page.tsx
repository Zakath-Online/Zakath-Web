import type { Metadata } from 'next';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { siteConfig } from '@/config/site';
import { ContactForm } from '@/features/contact/ContactForm';
import { openToSearch } from '@/config/search';

export const metadata: Metadata = {
  ...openToSearch('/contact'),
  title: 'Contact',
  description:
    'How to reach the Zakath Online community with a question, a correction or an offer to help.',
};

const CHANNELS = [
  {
    title: 'Questions and ideas',
    body: 'Start or join a conversation in GitHub Discussions.',
    href: siteConfig.links.discussions,
    cta: 'Open discussions',
  },
  {
    title: 'Report a problem',
    body: 'Found a bug or something unclear? Open an issue in the relevant repository.',
    href: siteConfig.links.github,
    cta: 'Browse repositories',
  },
  {
    title: 'Security concerns',
    body: 'Please report vulnerabilities privately. Do not use public issues.',
    href: siteConfig.links.security,
    cta: 'Report privately',
  },
  {
    title: 'Scholars and researchers',
    body: 'Propose or review methodology documents in the open.',
    href: siteConfig.links.methodologies,
    cta: 'Go to methodologies',
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lead="Zakath Online is run in the open on GitHub. These are the best ways to reach the community."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {siteConfig.waitlist.projectId && (
          <section aria-labelledby="message-heading" className="mb-12 max-w-2xl">
            <h2 id="message-heading" className="text-2xl">
              Send us a message
            </h2>
            <p className="mt-2 text-muted">
              Questions, problems, complaints or requests about your data reach the Zakath Online
              team directly. We reply by email. See the{' '}
              <a href="/legal/privacy#contact">privacy policy</a> for how we handle your message.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </section>
        )}
        <ul className="grid gap-5 sm:grid-cols-2">
          {CHANNELS.map((c) => (
            <li key={c.title}>
              <Card className="h-full">
                <h2 className="text-xl">{c.title}</h2>
                <p className="mt-2 text-muted">{c.body}</p>
                <p className="mt-4">
                  <a href={c.href} className="font-semibold text-emerald-800 underline">
                    {c.cta}
                  </a>
                </p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted">
          Please don&apos;t share personal financial details in public discussions or issues.
        </p>
      </div>
    </>
  );
}
