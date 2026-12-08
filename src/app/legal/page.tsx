import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/common/PageHeader';

export const metadata: Metadata = { title: 'Legal' };

export default function LegalIndexPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Legal information" />
      <ul className="prose-zo mx-auto px-4 py-12 sm:px-6">
        <li>
          <Link href="/legal/privacy">Privacy policy</Link>
        </li>
        <li>
          <Link href="/legal/terms">Terms of use</Link>
        </li>
      </ul>
    </>
  );
}
