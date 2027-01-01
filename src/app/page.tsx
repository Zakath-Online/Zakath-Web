import type { Metadata } from 'next';
import Link from 'next/link';
import { OrnamentDivider } from '@/components/common/StarOrnament';
import { Section } from '@/components/common/Section';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { siteConfig } from '@/config/site';
import { ASSET_CATEGORY_INFO } from '@/features/calculator/categories';
import { LEARN_TOPICS } from '@/features/content/learn';
import { WaitlistForm } from '@/features/waitlist/WaitlistForm';
import { openToSearch } from '@/config/search';

export const metadata: Metadata = {
  ...openToSearch('/'),
  title: { absolute: `${siteConfig.name}: ${siteConfig.tagline}` },
  description: siteConfig.description,
};

const SITE_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      sameAs: [siteConfig.links.github],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: siteConfig.locale,
      publisher: { '@id': `${siteConfig.url}/#organization` },
    },
  ],
};

const STEPS = [
  {
    title: 'Enter what you own and owe',
    body: 'Record savings, gold, investments, business assets and debts in plain language, at current values.',
  },
  {
    title: 'Choose a documented methodology',
    body: 'Each methodology is written down, versioned and reviewed in the open, so you know which rules apply.',
  },
  {
    title: 'See every step of the result',
    body: 'Each figure is traced back to your entries, the prices used and the methodology rule applied.',
  },
];

const TRUST = [
  {
    title: 'Open source, end to end',
    body: 'The calculation engine, website and methodology documents are public on GitHub for anyone to inspect.',
  },
  {
    title: 'Scholarly review before release',
    body: 'A methodology is marked approved only after a documented review. Unreviewed rules are never presented as authoritative.',
  },
  {
    title: 'Differences respected',
    body: 'Where scholars differ, we document each position and let you see which one a result follows.',
  },
  {
    title: 'Private by design',
    body: 'Calculations run in your browser. Your financial details are not sent to or stored on our servers.',
  },
];

function GeometricBackdrop() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full text-gold-500/[0.07]"
    >
      <defs>
        <pattern id="khatam" width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="16" y="16" width="32" height="32" />
            <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#khatam)" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_DATA) }}
      />
      <section className="relative overflow-hidden bg-emerald-900 text-ivory">
        <GeometricBackdrop />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">
            Open-source · In development
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight text-ivory sm:text-6xl">
            Calculate your Zakat with clarity and confidence
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-emerald-100">
            Zakath Online is building a transparent Zakat calculator and learning resource. Every
            rule is documented, every figure can be traced, and calculation methods are reviewed by
            scholars before they are relied on.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/calculator" variant="accent">
              Start calculating
            </ButtonLink>
            <ButtonLink href="/methodology" variant="inverted">
              How we calculate
            </ButtonLink>
            {siteConfig.waitlist.projectId && (
              <ButtonLink href="#waitlist" variant="inverted">
                Join the {siteConfig.appName} waitlist
              </ButtonLink>
            )}
          </div>
          <p className="mt-6 text-sm text-emerald-200">
            The calculator is a development preview and does not yet produce a Zakat amount.
          </p>
        </div>
      </section>

      <Section
        id="how-it-works"
        title="How the calculator works"
        intro="A clear, three-step process that shows its working instead of giving you a single unexplained number. Step one works in the preview today; steps two and three open once the first methodology completes scholarly review."
      >
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Card className="h-full">
                <span className="font-serif text-3xl text-gold-700" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {siteConfig.waitlist.projectId && (
        <Section
          id="waitlist"
          tone="emerald"
          title={`${siteConfig.appName}: your Zakat, year after year`}
          intro="A free app that remembers what you own and owe. At each hawl it brings last year's figures back and asks only what changed, then keeps a record of every year and payment."
        >
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <ul className="list-disc space-y-3 pl-5 text-lg text-emerald-100 marker:text-gold-400">
              <li>Sign in with Google or email.</li>
              <li>Figures stored encrypted, with export and deletion at any time.</li>
              <li>Reminders before your hawl date.</li>
              <li>Calculations still run in your browser, by the same open engine.</li>
            </ul>
            <WaitlistForm />
          </div>
        </Section>
      )}

      <Section
        id="assets"
        tone="cream"
        title="Supported asset categories"
        intro="The calculator is built to cover the kinds of wealth people most often ask about. You can enter all of them in the preview; how each is treated depends on the reviewed methodology."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ASSET_CATEGORY_INFO.map((c) => (
            <li key={c.id} className="rounded-card border border-sand bg-ivory p-5">
              <h3 className="font-sans text-base font-semibold text-emerald-900">{c.label}</h3>
              <p className="mt-1.5 text-sm text-muted">{c.description}</p>
            </li>
          ))}
          <li className="rounded-card border border-sand bg-ivory p-5">
            <h3 className="font-sans text-base font-semibold text-emerald-900">
              Liabilities and deductions
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Debts, instalments and bills, applied only where a methodology permits.
            </p>
          </li>
        </ul>
      </Section>

      <Section id="methodology" title="Transparent methodology">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="prose-zo text-lg">
            <p>
              Zakat calculations involve questions on which qualified scholars hold different,
              well-founded views. Rather than hiding those choices inside software, we write each
              methodology down: its sources, its assumptions and where opinions differ.
            </p>
            <p>
              Every methodology has an identifier, a version and a review status. A result always
              tells you which methodology produced it.
            </p>
            <p>
              <Link href="/methodology">Read about our methodology process</Link>
            </p>
          </div>
          <Card>
            <h3 className="font-sans text-base font-semibold">Methodology review status</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-between gap-4">
                <span>Proposed</span>
                <Badge tone="planned">Open for discussion</Badge>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Under review</span>
                <Badge tone="review">With reviewers</Badge>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Approved</span>
                <Badge tone="implemented">Documented review complete</Badge>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span>Deprecated</span>
                <Badge tone="planned">Kept for history</Badge>
              </li>
            </ul>
            <p className="mt-5 border-t border-sand pt-4 text-sm text-muted">
              Today: <strong className="text-ink">no methodology has been approved yet.</strong>
            </p>
          </Card>
        </div>
      </Section>

      <Section
        id="learn"
        tone="cream"
        title="Learn about Zakat"
        intro="Clear explanations, written carefully and reviewed before publication."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {LEARN_TOPICS.slice(0, 3).map((t) => (
            <li key={t.slug} className="rounded-card border border-sand bg-ivory p-5">
              <Badge tone={t.status === 'in_preparation' ? 'preview' : 'planned'}>
                {t.status === 'in_preparation' ? 'In preparation' : 'Planned'}
              </Badge>
              <h3 className="mt-3 text-xl">{t.title}</h3>
              <p className="mt-2 text-sm text-muted">{t.summary}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/learn" className="font-semibold text-emerald-800 underline">
            See all learning topics
          </Link>
        </p>
      </Section>

      <Section
        id="trust"
        tone="emerald"
        title="Built on trust and good governance"
        intro="Accuracy matters more than speed. These commitments shape every decision in the project."
      >
        <ul className="grid gap-8 sm:grid-cols-2">
          {TRUST.map((t) => (
            <li key={t.title} className="border-l-2 border-gold-500 pl-5">
              <h3 className="text-xl text-ivory">{t.title}</h3>
              <p className="mt-2 text-emerald-100">{t.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="cta-heading" className="py-20 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <OrnamentDivider className="justify-center" />
          <h2 id="cta-heading" className="mt-6 text-3xl sm:text-4xl">
            Help build a Zakat tool people can trust
          </h2>
          <p className="mt-4 text-lg text-muted">
            Developers, designers, translators, researchers and scholars are all welcome.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={siteConfig.links.contributing}>Contribute on GitHub</ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              About the project
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
