import Link from 'next/link';
import { footerNav, siteConfig } from '@/config/site';
import { Logo } from './Logo';

export function SiteFooter() {
  return (
    <footer className="bg-emerald-950 text-emerald-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Open-source tools for calculating and understanding Zakat, built in the open and
            reviewed with care.
          </p>
        </div>
        {Object.entries(footerNav).map(([group, links]) => (
          <nav key={group} aria-label={group}>
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-gold-400">
              {group}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-emerald-100 hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-emerald-800">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-emerald-200 sm:px-6">
          © Zakath Online contributors. Code licensed under Apache-2.0; original content under CC BY
          4.0.{' '}
          <a href={siteConfig.links.github} className="underline hover:text-ivory">
            Source on GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
