import { DesktopNav } from '@/components/navigation/DesktopNav';
import { MobileNav } from '@/components/navigation/MobileNav';
import { ButtonLink } from '@/components/ui/Button';
import { Logo } from './Logo';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <DesktopNav />
          <ButtonLink href="/calculator" className="hidden sm:inline-flex">
            Start calculating
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
