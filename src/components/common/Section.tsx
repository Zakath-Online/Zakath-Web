import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Section({
  id,
  title,
  intro,
  tone = 'plain',
  children,
}: {
  id?: string;
  title?: string;
  intro?: ReactNode;
  tone?: 'plain' | 'cream' | 'emerald';
  children: ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        'py-16 sm:py-20',
        tone === 'cream' && 'bg-cream/60',
        tone === 'emerald' && 'bg-emerald-900 text-ivory',
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {title && (
          <h2
            id={headingId}
            className={cn('text-3xl sm:text-4xl', tone === 'emerald' && 'text-ivory')}
          >
            {title}
          </h2>
        )}
        {intro && (
          <div
            className={cn(
              'mt-4 max-w-2xl text-lg',
              tone === 'emerald' ? 'text-emerald-100' : 'text-muted',
            )}
          >
            {intro}
          </div>
        )}
        <div className={title || intro ? 'mt-10' : undefined}>{children}</div>
      </div>
    </section>
  );
}
