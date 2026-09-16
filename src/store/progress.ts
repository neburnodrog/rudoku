import type { Difficulty } from "@/engine";

/** The name never reaches a storage key, so a rename cannot orphan progress. */
export const STORAGE_KEY = "sudoku-progress";

export const PROGRESS_VERSION = 1;

export type SolveStats = {
  seconds: number;
  hints: number;
};

/** Ticket 22 owns the full table. Slice 20 reads the one value it needs. */
export type Settings = {
  mistakeFeedback: boolean;
};

export const DEFAULT_SETTINGS: Settings = { mistakeFeedback: false };

export type ProgressDocument = {
  version: number;
  lastDifficulty: Difficulty | null;
  freePlay: Partial<Record<Difficulty, Record<string, SolveStats>>>;
  settings: Partial<Settings>;
};

export function emptyProgress(): ProgressDocument {
  return {
    version: PROGRESS_VERSION,
    lastDifficulty: null,
    freePlay: {},
    settings: {},
  };
}

/** Anything unreadable is one empty document. Ticket 21 adds the migrations
 *  and the backup key. */
export function parseProgress(raw: string | null): ProgressDocument {
  if (raw === null) return emptyProgress();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return emptyProgress();
  }
  if (typeof parsed !== "object" || parsed === null) return emptyProgress();
  const document = parsed as Partial<ProgressDocument>;
  return {
    version:
      typeof document.version === "number" ? document.version : PROGRESS_VERSION,
    lastDifficulty: document.lastDifficulty ?? null,
    freePlay: document.freePlay ?? {},
    settings: document.settings ?? {},
  };
}

export function solvedIds(
  document: ProgressDocument,
  difficulty: Difficulty,
): ReadonlySet<string> {
  return new Set(Object.keys(document.freePlay[difficulty] ?? {}));
}

/** Every field is coerced, so a hand-edited or half-written value reads as its
 *  default instead of as a truthy string. */
export function settingsOf(document: ProgressDocument): Settings {
  const stored = document.settings;
  return {
    mistakeFeedback:
      typeof stored.mistakeFeedback === "boolean"
        ? stored.mistakeFeedback
        : DEFAULT_SETTINGS.mistakeFeedback,
  };
}

export function withSolve(
  document: ProgressDocument,
  difficulty: Difficulty,
  id: string,
  stats: SolveStats,
): ProgressDocument {
  return {
    ...document,
    freePlay: {
      ...document.freePlay,
      [difficulty]: { ...document.freePlay[difficulty], [id]: stats },
    },
  };
}

export function withPoolRecycled(
  document: ProgressDocument,
  difficulty: Difficulty,
): ProgressDocument {
  return {
    ...document,
    freePlay: { ...document.freePlay, [difficulty]: {} },
  };
}

export function withLastDifficulty(
  document: ProgressDocument,
  difficulty: Difficulty,
): ProgressDocument {
  return { ...document, lastDifficulty: difficulty };
}

export function readProgress(): ProgressDocument {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyProgress();
  }
}

export function writeProgress(document: ProgressDocument): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(document));
  } catch {
    // A full or blocked store costs the player persistence, never the game.
  }
}

export function updateProgress(
  change: (document: ProgressDocument) => ProgressDocument,
): ProgressDocument {
  const next = change(readProgress());
  writeProgress(next);
  return next;
}
