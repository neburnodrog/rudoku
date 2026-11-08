import { DIFFICULTIES, difficultyLabel } from "@/config/difficulty";
import { LESSONS, type Lesson } from "@/config/lessons";
import type { Difficulty } from "@/engine";
import {
  dailyContext,
  freePlayContext,
  snapshotAt,
  type ProgressDocument,
} from "./progress";

export type ResumeTarget = {
  label: string;
  href: string;
};

export type ResumeContext = {
  /** Today's puzzle date, `YYYY-MM-DD`. */
  today: string;
  lessons?: readonly Lesson[];
};

/** The last difficulty played wins, so the slot points where the player left
 *  off rather than at the first difficulty that happens to hold a snapshot. */
function unfinishedDifficulty(
  document: ProgressDocument,
): Difficulty | null {
  const order =
    document.lastDifficulty === null
      ? DIFFICULTIES
      : [
          document.lastDifficulty,
          ...DIFFICULTIES.filter((value) => value !== document.lastDifficulty),
        ];
  return (
    order.find(
      (difficulty) => snapshotAt(document, freePlayContext(difficulty)) !== null,
    ) ?? null
  );
}

function nextUndoneLesson(
  document: ProgressDocument,
  lessons: readonly Lesson[],
): Lesson | null {
  return (
    lessons.find(
      (lesson) => Object.keys(document.lessons[lesson.slug] ?? {}).length === 0,
    ) ?? null
  );
}

/**
 * One link: the daily in progress, else free play in progress, else the next
 * lesson. A player with nothing left gets null, which the slot renders as
 * nothing rather than as a dead link.
 */
export function resumeTarget(
  document: ProgressDocument,
  { today, lessons = LESSONS }: ResumeContext,
): ResumeTarget | null {
  if (snapshotAt(document, dailyContext(today)) !== null) {
    return { label: "Resume today's daily", href: "/daily" };
  }

  const difficulty = unfinishedDifficulty(document);
  if (difficulty !== null) {
    return {
      label: `Resume ${difficultyLabel(difficulty)} free play`,
      href: `/play/${difficulty}`,
    };
  }

  const lesson = nextUndoneLesson(document, lessons);
  if (lesson !== null) {
    return { label: `Start ${lesson.title}`, href: `/lessons/${lesson.slug}` };
  }

  return null;
}

/** The daily's key, in the player's own time zone: the puzzle changes when
 *  their date does, not when UTC's does. */
export function todayKey(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}
