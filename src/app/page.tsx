import { EntryCard } from "@/components/entry-card";
import { LastDifficulty } from "@/components/last-difficulty";
import { StoredResumeSlot } from "@/components/resume-slot";
import { APP_NAME, APP_TAGLINE } from "@/config/app";

export default function LandingPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-16">
      <header className="flex flex-col gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-soft">
          {APP_NAME}
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{APP_TAGLINE}</h1>
      </header>

      <StoredResumeSlot />

      <ul aria-label="Entry points" className="grid gap-4 sm:grid-cols-3">
        <EntryCard
          title="Lessons"
          description="Walk the technique ladder, from naked single to BUG+1."
          href="/lessons"
        />
        <EntryCard
          title="Free play"
          description="Endless puzzles at four difficulties, with teaching hints."
          href="/play"
          meta={<LastDifficulty />}
        />
        <EntryCard
          title="Daily"
          description="One shared Hard grid, the same for everyone today."
          href="/daily"
        />
      </ul>
    </main>
  );
}
