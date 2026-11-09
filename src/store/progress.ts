import type { Difficulty } from "@/engine";

/** The name never reaches a storage key, so a rename cannot orphan progress. */
export const STORAGE_KEY = "sudoku-progress";

/** Where unreadable data goes, so a parse bug never destroys a player's
 *  progress beyond recovery. */
export const BACKUP_KEY = "sudoku-progress-corrupt";

export const PROGRESS_VERSION = 2;

export type SolveStats = {
  seconds: number;
  hints: number;
};

/** One unfinished puzzle. History is not part of it: undo does not survive a
 *  reload. */
export type Snapshot = {
  puzzleId: string;
  /** 81 characters, "." for empty. A snapshot whose givens no longer match the
   *  served puzzle belongs to an older dataset and is dropped. */
  givens: string;
  /** 81 characters, "." for empty. */
  entries: string;
  /** 81 groups of digits, comma separated: "12,,3,...". */
  annotations: string;
  seconds: number;
  hints: number;
};

/** Every player preference. The defaults are the table in ticket 22. */
export type Settings = {
  mistakeFeedback: boolean;
  /** False hides the timer on the board page. */
  timer: boolean;
  colorblind: boolean;
  peerWash: boolean;
  sameDigitWash: boolean;
  conflictMarking: boolean;
  autoCandidates: boolean;
  hints: boolean;
};

export type SettingKey = keyof Settings;

export const DEFAULT_SETTINGS: Settings = {
  mistakeFeedback: false,
  timer: true,
  colorblind: false,
  peerWash: false,
  sameDigitWash: true,
  conflictMarking: true,
  autoCandidates: false,
  hints: true,
};

export const SETTING_KEYS = Object.keys(DEFAULT_SETTINGS) as readonly SettingKey[];

/** Ids and stats are kept apart because a recycle clears what has been seen
 *  and keeps every time the player ever posted. */
export type DifficultyProgress = {
  /** Solved since the last recycle. This is what selection subtracts. */
  seen: readonly string[];
  /** Every solve, across recycles. */
  stats: Record<string, SolveStats>;
};

export type ProgressDocument = {
  version: number;
  lastDifficulty: Difficulty | null;
  freePlay: Partial<Record<Difficulty, DifficultyProgress>>;
  /** Keyed by the puzzle's date, `YYYY-MM-DD`. */
  daily: Record<string, SolveStats>;
  /** Lesson slug to the practice ids solved under it. */
  lessons: Record<string, Record<string, SolveStats>>;
  settings: Partial<Settings>;
  /** Keyed by game context: see `freePlayContext` and `dailyContext`. */
  snapshots: Record<string, Snapshot>;
};

export function emptyProgress(): ProgressDocument {
  return {
    version: PROGRESS_VERSION,
    lastDifficulty: null,
    freePlay: {},
    daily: {},
    lessons: {},
    settings: {},
    snapshots: {},
  };
}

export function freePlayContext(difficulty: Difficulty): string {
  return `free:${difficulty}`;
}

export function dailyContext(date: string): string {
  return `daily:${date}`;
}

type StoredDocument = Record<string, unknown>;

/**
 * One pure step from version n to n+1, keyed by the version it reads. A
 * document two versions behind runs every step in order.
 */
const MIGRATIONS: Record<number, (document: StoredDocument) => StoredDocument> = {
  // Version 1 held one id-to-stats map per difficulty, which a recycle wiped.
  1: (document) => ({
    ...document,
    version: 2,
    freePlay: Object.fromEntries(
      Object.entries((document.freePlay ?? {}) as Record<string, unknown>).map(
        ([difficulty, solved]) => [
          difficulty,
          {
            seen: Object.keys((solved ?? {}) as object),
            stats: solved ?? {},
          },
        ],
      ),
    ),
    daily: {},
    lessons: {},
    snapshots: {},
  }),
};

/** The oldest version this build can read. */
const OLDEST_VERSION = 1;

export type ParseResult = {
  document: ProgressDocument;
  /** True when the stored value was unreadable and the empty document stands
   *  in for it. The caller is the one that keeps the backup. */
  corrupt: boolean;
};

function clean(raw: unknown): ParseResult {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { document: emptyProgress(), corrupt: true };
  }
  const document = raw as Partial<ProgressDocument>;
  return {
    document: {
      version: PROGRESS_VERSION,
      lastDifficulty: document.lastDifficulty ?? null,
      freePlay: document.freePlay ?? {},
      daily: document.daily ?? {},
      lessons: document.lessons ?? {},
      settings: document.settings ?? {},
      snapshots: document.snapshots ?? {},
    },
    corrupt: false,
  };
}

export function parseProgress(raw: string | null): ParseResult {
  if (raw === null) return { document: emptyProgress(), corrupt: false };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { document: emptyProgress(), corrupt: true };
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { document: emptyProgress(), corrupt: true };
  }

  let stored = parsed as StoredDocument;
  const version = stored.version;
  if (
    typeof version !== "number" ||
    !Number.isInteger(version) ||
    version < OLDEST_VERSION ||
    version > PROGRESS_VERSION
  ) {
    return { document: emptyProgress(), corrupt: true };
  }

  for (let step = version; step < PROGRESS_VERSION; step += 1) {
    const migrate = MIGRATIONS[step];
    if (!migrate) return { document: emptyProgress(), corrupt: true };
    stored = migrate(stored);
  }
  return clean(stored);
}

export function solvedIds(
  document: ProgressDocument,
  difficulty: Difficulty,
): ReadonlySet<string> {
  return new Set(document.freePlay[difficulty]?.seen ?? []);
}

export function statsOf(
  document: ProgressDocument,
  difficulty: Difficulty,
): Record<string, SolveStats> {
  return document.freePlay[difficulty]?.stats ?? {};
}

/** Every field is coerced, so a hand-edited or half-written value reads as its
 *  default instead of as a truthy string. A key the document never stored is
 *  what a first visit looks like, which is why settings are stored partial. */
export function settingsOf(document: ProgressDocument): Settings {
  const stored = document.settings;
  const settings = { ...DEFAULT_SETTINGS };
  for (const key of SETTING_KEYS) {
    const value = stored[key];
    if (typeof value === "boolean") settings[key] = value;
  }
  return settings;
}

export function withSetting(
  document: ProgressDocument,
  key: SettingKey,
  value: boolean,
): ProgressDocument {
  return { ...document, settings: { ...document.settings, [key]: value } };
}

export function withSolve(
  document: ProgressDocument,
  difficulty: Difficulty,
  id: string,
  stats: SolveStats,
): ProgressDocument {
  const current = document.freePlay[difficulty];
  const seen = current?.seen ?? [];
  return {
    ...document,
    freePlay: {
      ...document.freePlay,
      [difficulty]: {
        seen: seen.includes(id) ? seen : [...seen, id],
        stats: { ...current?.stats, [id]: stats },
      },
    },
  };
}

export function withPoolRecycled(
  document: ProgressDocument,
  difficulty: Difficulty,
): ProgressDocument {
  return {
    ...document,
    freePlay: {
      ...document.freePlay,
      [difficulty]: { seen: [], stats: statsOf(document, difficulty) },
    },
  };
}

export function withLastDifficulty(
  document: ProgressDocument,
  difficulty: Difficulty,
): ProgressDocument {
  return { ...document, lastDifficulty: difficulty };
}

export function snapshotAt(
  document: ProgressDocument,
  context: string,
): Snapshot | null {
  return document.snapshots[context] ?? null;
}

export function withSnapshot(
  document: ProgressDocument,
  context: string,
  snapshot: Snapshot,
): ProgressDocument {
  return {
    ...document,
    snapshots: { ...document.snapshots, [context]: snapshot },
  };
}

export function withoutSnapshot(
  document: ProgressDocument,
  context: string,
): ProgressDocument {
  const snapshots = { ...document.snapshots };
  delete snapshots[context];
  return { ...document, snapshots };
}

export function readProgress(): ProgressDocument {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return emptyProgress();
  }

  const { document, corrupt } = parseProgress(raw);
  if (corrupt && raw !== null) {
    try {
      localStorage.setItem(BACKUP_KEY, raw);
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Losing the backup costs recovery, never the fresh start.
    }
  }
  return document;
}

const listeners = new Set<() => void>();

export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function writeProgress(document: ProgressDocument): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(document));
  } catch {
    // A full or blocked store costs the player persistence, never the game.
  }
  for (const listener of listeners) listener();
}

let cached: ProgressDocument | null = null;
let cachedRaw: string | null = null;

/**
 * The document React reads. It must hand back the same object until storage
 * actually changes, so it re-parses only when the raw string does, which also
 * picks up a write another tab made.
 */
export function progressSnapshot(): ProgressDocument {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (cached === null || raw !== cachedRaw) {
    cached = readProgress();
    cachedRaw = raw;
  }
  return cached;
}

export function updateProgress(
  change: (document: ProgressDocument) => ProgressDocument,
): ProgressDocument {
  const next = change(readProgress());
  writeProgress(next);
  return next;
}
