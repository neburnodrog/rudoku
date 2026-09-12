import Link from "next/link";

export type EntryCardProps = {
  title: string;
  description: string;
  href: string;
  meta?: React.ReactNode;
};

export function EntryCard({ title, description, href, meta }: EntryCardProps) {
  return (
    <li>
      <Link
        href={href}
        className="flex h-full flex-col gap-2 rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-ink-soft">{description}</p>
        {meta ? <p className="mt-auto pt-3 text-xs text-ink-soft">{meta}</p> : null}
      </Link>
    </li>
  );
}
