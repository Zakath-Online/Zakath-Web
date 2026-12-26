import type { Metadata } from 'next';
import { PageHeader } from '@/components/common/PageHeader';
import { siteConfig } from '@/config/site';
import { openToSearch } from '@/config/search';

export const metadata: Metadata = {
  ...openToSearch('/about'),
  title: 'About',
  description: 'Why Zakath Online exists, the principles it follows and how to take part.',
};

const PRINCIPLES = [
  'Accuracy over convenience.',
  'Transparency in every calculation.',
  'Religious methodology reviewed by qualified scholars.',
  'Open-source collaboration.',
  'Privacy and security by design.',
  'Built for many languages and countries from the start.',
  'Reusable, modular architecture.',
  'An accessible, inclusive experience.',
  'Clear separation between calculations and any AI-generated explanation.',
  'Long-term maintainability.',
];

const REPOS = [
  ['Zakath-Engine', siteConfig.links.engine, 'The deterministic calculation engine.'],
  [
    'Zakath-Methodologies',
    siteConfig.links.methodologies,
    'Scholarly basis and methodology specifications.',
  ],
  ['Zakath-Web', siteConfig.links.web, 'This website and calculator.'],
  [
    'Zakath-Integrations',
    siteConfig.links.integrations,
    'Gold, silver and currency data adapters.',
  ],
  ['Zakath-Docs', siteConfig.links.docs, 'Technical documentation and contributor handbook.'],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About Zakath Online"
        lead="An open-source initiative building accessible, transparent and reliable tools for calculating and learning about Zakat."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="prose-zo">
          <h2>Why we exist</h2>
          <p>
            Many people find calculating Zakat confusing. Existing tools often give a single number
            without explaining which rules produced it, or quietly assume one scholarly position
            applies to everyone. Zakath Online aims to make every step visible, to document where
            scholars differ, and to keep the religious basis of the calculations under careful,
            accountable review.
          </p>
          <p>
            The project is designed for international use. Sri Lanka is the first community we plan
            to serve in depth.
          </p>

          <h2>Our principles</h2>
          <ol>
            {PRINCIPLES.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>

          <h2>Where we are</h2>
          <p>
            Zakath Online is at an early stage. The calculation engine&apos;s foundations, this
            website and the methodology review process are in place. No calculation methodology has
            completed scholarly review yet, so the calculator is a development preview.
          </p>

          <h2>How the project is organised</h2>
          <ul>
            {REPOS.map(([name, href, body]) => (
              <li key={name}>
                <a href={href}>{name}</a>: {body}
              </li>
            ))}
          </ul>

          <h2>Get involved</h2>
          <ul>
            <li>
              <strong>Developers and designers:</strong> pick up an issue in any repository.
            </li>
            <li>
              <strong>Scholars and Islamic finance researchers:</strong> review or propose
              methodology documents.
            </li>
            <li>
              <strong>Translators:</strong> help make the platform available in more languages,
              starting with Sinhala and Tamil.
            </li>
            <li>
              <strong>Everyone:</strong> report problems and share ideas.
            </li>
          </ul>
          <p>
            Start with the <a href={siteConfig.links.contributing}>contribution guide</a>.
          </p>
        </div>
      </div>
    </>
  );
}
