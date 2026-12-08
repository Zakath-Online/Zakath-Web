import { OrnamentDivider } from './StarOrnament';

export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="border-b border-sand bg-cream/60">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-700">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl leading-tight sm:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-lg text-muted">{lead}</p>}
        <OrnamentDivider className="mt-8" />
      </div>
    </header>
  );
}
