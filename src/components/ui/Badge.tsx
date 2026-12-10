import { cn } from '@/lib/cn';

export type BadgeTone = 'implemented' | 'preview' | 'planned' | 'review';

const tones: Record<BadgeTone, string> = {
  implemented: 'bg-emerald-100 text-emerald-900',
  preview: 'bg-cream text-gold-900 ring-1 ring-gold-500/40',
  planned: 'bg-sand/60 text-muted',
  review: 'bg-cream text-gold-900',
};

export function Badge({ tone, children }: { tone: BadgeTone; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
