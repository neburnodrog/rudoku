"use client";

import Link from "next/link";
import { useMemo } from "react";
import { resumeTarget, todayKey, type ResumeTarget } from "@/store/resume";
import { useProgress } from "@/store/use-progress";

export type { ResumeTarget };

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

/** Progress lives on the device, so the one link can only be chosen in the
 *  browser. The static page ships the spacer. */
export function StoredResumeSlot() {
  const progress = useProgress();
  const target = useMemo(
    () =>
      progress === null
        ? undefined
        : (resumeTarget(progress, { today: todayKey() }) ?? undefined),
    [progress],
  );

  return <ResumeSlot target={target} />;
}
