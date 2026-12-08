import Link from 'next/link';
import { StarOrnament } from '@/components/common/StarOrnament';

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-serif text-xl font-semibold no-underline ${
        inverted ? 'text-ivory' : 'text-emerald-900'
      }`}
    >
      <StarOrnament className="h-6 w-6" />
      <span>
        Zakath <span className={inverted ? 'text-gold-400' : 'text-gold-700'}>Online</span>
      </span>
    </Link>
  );
}
