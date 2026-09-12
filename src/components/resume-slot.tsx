import Link from "next/link";

export type ResumeTarget = {
  label: string;
  href: string;
};

/**
 * Ticket 15: with no target the slot renders a bare spacer, so a player who
 * finished everything meets neither a dead link nor an empty landmark.
 */
export function ResumeSlot({ target }: { target?: ResumeTarget }) {
  if (!target) return <div className="min-h-6" />;

  return (
    <section aria-label="Resume" className="min-h-6">
      <Link
        href={target.href}
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-surface"
      >
        {target.label}
      </Link>
    </section>
  );
}
