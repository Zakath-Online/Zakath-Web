import Link from 'next/link';

/** Standard disclosure shown wherever calculator output could be mistaken for guidance. */
export function PreviewNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Development preview notice"
      className="rounded-lg border border-gold-500/50 bg-cream px-4 py-3 text-sm text-ink"
    >
      <p>
        <strong className="font-semibold text-gold-700">Development preview.</strong> No calculation
        methodology has completed scholarly review yet, so this tool does not produce a Zakat amount
        and nothing here is a religious ruling.
        {!compact && (
          <>
            {' '}
            For your own Zakat, please consult a qualified scholar.{' '}
            <Link href="/methodology" className="font-medium text-emerald-800 underline">
              How methodologies are reviewed
            </Link>
          </>
        )}
      </p>
    </aside>
  );
}
