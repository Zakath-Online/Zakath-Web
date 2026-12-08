import type { Metadata } from 'next';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { siteConfig } from '@/config/site';
import { LEARN_TOPICS } from '@/features/content/learn';

export const metadata: Metadata = {
  title: 'Learn',
  description:
    'Educational resources about Zakat from Zakath Online, written and reviewed with care.',
};

export default function LearnPage() {
  return (
    <>
      <PageHeader
        eyebrow="Educational resources"
        title="Learn about Zakat"
        lead="Clear, carefully sourced explanations. Articles are published only after review, so this library will grow steadily."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <ul className="grid gap-5 sm:grid-cols-2">
          {LEARN_TOPICS.map((topic) => (
            <li key={topic.slug} className="rounded-card border border-sand bg-white/70 p-6">
              <Badge tone={topic.status === 'in_preparation' ? 'preview' : 'planned'}>
                {topic.status === 'in_preparation' ? 'In preparation' : 'Planned'}
              </Badge>
              <h2 className="mt-3 text-2xl">{topic.title}</h2>
              <p className="mt-2 text-muted">{topic.summary}</p>
            </li>
          ))}
        </ul>
        <div className="prose-zo mt-12">
          <h2>Can you help write or review?</h2>
          <p>
            We welcome writers, editors, translators and subject experts. Educational content is
            original, cites its sources and is licensed under CC BY 4.0. We never copy copyrighted
            translations or texts without permission. Read the{' '}
            <a href={siteConfig.links.contributing}>contribution guide</a> to get started.
          </p>
        </div>
      </div>
    </>
  );
}
