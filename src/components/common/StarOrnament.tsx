import { cn } from '@/lib/cn';

/** Eight-pointed star built from two overlapping squares. Decorative only. */
export function StarOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn('h-5 w-5 text-gold-500', className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="5" y="5" width="14" height="14" />
        <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      </g>
    </svg>
  );
}

export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)} aria-hidden="true">
      <span className="h-px w-12 bg-gold-500/50" />
      <StarOrnament className="h-4 w-4" />
      <span className="h-px w-12 bg-gold-500/50" />
    </div>
  );
}
