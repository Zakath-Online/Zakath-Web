import type { Metadata } from 'next';
import { PageHeader } from '@/components/common/PageHeader';
import { FAQ } from '@/features/content/faq';
import { openToSearch } from '@/config/search';

export const metadata: Metadata = {
  ...openToSearch('/faq'),
  title: 'Frequently asked questions',
  description:
    'Answers to common questions about Zakath Online, its calculator and how it is reviewed.',
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="About the platform and how it works. For questions about your own Zakat, please consult a qualified scholar."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="divide-y divide-sand rounded-card border border-sand bg-white/70">
          {FAQ.map((item) => (
            <details
              key={item.question}
              className="group p-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-serif text-lg text-emerald-900">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-2xl text-gold-700 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
