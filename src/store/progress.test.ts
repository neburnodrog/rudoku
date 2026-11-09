import { beforeEach, describe, expect, it } from "vitest";
import {
  BACKUP_KEY,
  PROGRESS_VERSION,
  STORAGE_KEY,
  dailyContext,
  emptyProgress,
  freePlayContext,
  parseProgress,
  readProgress,
  settingsOf,
  snapshotAt,
  statsOf,
  solvedIds,
  updateProgress,
  withLastDifficulty,
  withPoolRecycled,
  withSetting,
  withSnapshot,
  withSolve,
  withoutSnapshot,
  writeProgress,
} from "./progress";

const stats = { seconds: 92, hints: 1 };

beforeEach(() => {
  localStorage.clear();
});

describe("reading a stored document", () => {
  it("starts empty when nothing is stored", () => {
    expect(readProgress()).toEqual(emptyProgress());
  });

  it("starts empty rather than throwing on corrupt data", () => {
    expect(parseProgress("{ not json")).toEqual({
      document: emptyProgress(),
      corrupt: true,
    });
  });

  it("starts empty when the stored value is not a document", () => {
    expect(parseProgress('"a string"')).toEqual({
      document: emptyProgress(),
      corrupt: true,
    });
  });

  it("does not call an empty store corrupt", () => {
    expect(parseProgress(null).corrupt).toBe(false);
  });

  it("round-trips a document through storage", () => {
    const document = withSolve(emptyProgress(), "easy", "easy-1", stats);

    writeProgress(document);

    expect(readProgress()).toEqual(document);
  });

  it("stamps the document with the current version", () => {
    expect(emptyProgress().version).toBe(PROGRESS_VERSION);
  });

  it("writes under a key that does not carry the working name", () => {
    expect(STORAGE_KEY).not.toMatch(/rudoku/i);
  });
});

describe("free-play solves", () => {
  it("records a solved id with its stats", () => {
    const document = withSolve(emptyProgress(), "easy", "easy-1", stats);

    expect(statsOf(document, "easy")["easy-1"]).toEqual(stats);
    expect(solvedIds(document, "easy")).toEqual(new Set(["easy-1"]));
  });

  it("leaves the document it was given untouched", () => {
    const before = emptyProgress();

    withSolve(before, "easy", "easy-1", stats);

    expect(solvedIds(before, "easy").size).toBe(0);
  });

  it("keeps each difficulty's solved set apart", () => {
    const document = withSolve(
      withSolve(emptyProgress(), "easy", "easy-1", stats),
      "hard",
      "hard-1",
      stats,
    );

    expect(solvedIds(document, "easy")).toEqual(new Set(["easy-1"]));
    expect(solvedIds(document, "hard")).toEqual(new Set(["hard-1"]));
  });

  it("keeps the stats of a solve a later recycle clears from the seen set", () => {
    const document = withPoolRecycled(
      withSolve(emptyProgress(), "easy", "easy-1", stats),
      "easy",
    );

    expect(solvedIds(document, "easy").size).toBe(0);
    expect(statsOf(document, "easy")["easy-1"]).toEqual(stats);
  });

  it("clears one difficulty's solved set when its pool recycles", () => {
    const document = withPoolRecycled(
      withSolve(
        withSolve(emptyProgress(), "easy", "easy-1", stats),
        "hard",
        "hard-1",
        stats,
      ),
      "easy",
    );

    expect(solvedIds(document, "easy").size).toBe(0);
    expect(solvedIds(document, "hard")).toEqual(new Set(["hard-1"]));
  });
});

describe("the last played difficulty", () => {
  it("is empty before anything is played", () => {
    expect(emptyProgress().lastDifficulty).toBeNull();
  });

  it("remembers the difficulty it was given", () => {
    expect(withLastDifficulty(emptyProgress(), "hard").lastDifficulty).toBe(
      "hard",
    );
  });
});

describe("settings", () => {
  it("has the ticket 22 defaults on a first visit", () => {
    expect(settingsOf(emptyProgress())).toEqual({
      mistakeFeedback: false,
      timer: true,
      colorblind: false,
      peerWash: false,
      sameDigitWash: true,
      conflictMarking: true,
      autoCandidates: false,
      hints: true,
    });
  });

  it("keeps the settings it was not asked to change", () => {
    const document = withSetting(
      withSetting(emptyProgress(), "timer", false),
      "peerWash",
      true,
    );

    expect(settingsOf(document).timer).toBe(false);
    expect(settingsOf(document).peerWash).toBe(true);
    expect(settingsOf(document).sameDigitWash).toBe(true);
  });

  it("reads a default-on setting back as off once it is stored", () => {
    const document = withSetting(emptyProgress(), "sameDigitWash", false);

    expect(settingsOf(document).sameDigitWash).toBe(false);
  });

  it("reads a stored value that is not a boolean as the default", () => {
    const document = {
      ...emptyProgress(),
      settings: { mistakeFeedback: "on" } as unknown as { mistakeFeedback: boolean },
    };

    expect(settingsOf(document).mistakeFeedback).toBe(false);
  });

  it("reads a stored value over the default", () => {
    const document = { ...emptyProgress(), settings: { mistakeFeedback: true } };

    expect(settingsOf(document).mistakeFeedback).toBe(true);
  });
});

describe("updating storage", () => {
  it("applies a change to the stored document", () => {
    updateProgress((document) => withLastDifficulty(document, "expert"));

    expect(readProgress().lastDifficulty).toBe("expert");
  });
});

describe("migrations", () => {
  const v1 = {
    version: 1,
    lastDifficulty: "hard",
    freePlay: { easy: { "easy-1": stats } },
    settings: { mistakeFeedback: true },
  };

  it("carries a version 1 document forward with its progress intact", () => {
    const { document, corrupt } = parseProgress(JSON.stringify(v1));

    expect(corrupt).toBe(false);
    expect(document.version).toBe(PROGRESS_VERSION);
    expect(document.lastDifficulty).toBe("hard");
    expect(solvedIds(document, "easy")).toEqual(new Set(["easy-1"]));
    expect(settingsOf(document).mistakeFeedback).toBe(true);
  });

  it("gives a migrated document the fields its version lacked", () => {
    const { document } = parseProgress(JSON.stringify(v1));

    expect(statsOf(document, "easy")["easy-1"]).toEqual(stats);
    expect(document.daily).toEqual({});
    expect(document.lessons).toEqual({});
    expect(document.snapshots).toEqual({});
  });

  it("reads a document already at the current version unchanged", () => {
    const current = withSolve(emptyProgress(), "medium", "medium-1", stats);

    expect(parseProgress(JSON.stringify(current)).document).toEqual(current);
  });

  it("treats a version from a newer build as corrupt", () => {
    const future = { ...emptyProgress(), version: PROGRESS_VERSION + 1 };

    expect(parseProgress(JSON.stringify(future)).corrupt).toBe(true);
  });

  it("treats a missing version as corrupt", () => {
    expect(parseProgress(JSON.stringify({ freePlay: {} })).corrupt).toBe(true);
  });
});

describe("corrupt stored data", () => {
  it("starts the app clean and keeps the old blob under a backup key", () => {
    localStorage.setItem(STORAGE_KEY, "{ not json");

    expect(readProgress()).toEqual(emptyProgress());
    expect(localStorage.getItem(BACKUP_KEY)).toBe("{ not json");
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("keeps no backup when there was nothing stored", () => {
    expect(readProgress()).toEqual(emptyProgress());
    expect(localStorage.getItem(BACKUP_KEY)).toBeNull();
  });
});

describe("snapshots", () => {
  const snapshot = {
    puzzleId: "easy-1",
    givens: ".".repeat(81),
    entries: "1".repeat(81),
    annotations: "12,,3".padEnd(83, ","),
    seconds: 42,
    hints: 2,
  };
  const context = freePlayContext("easy");

  it("has none before anything is played", () => {
    expect(snapshotAt(emptyProgress(), context)).toBeNull();
  });

  it("round-trips through storage", () => {
    writeProgress(withSnapshot(emptyProgress(), context, snapshot));

    expect(snapshotAt(readProgress(), context)).toEqual(snapshot);
  });

  it("keeps one snapshot per game context", () => {
    const document = withSnapshot(
      withSnapshot(emptyProgress(), context, snapshot),
      dailyContext("2026-11-08"),
      { ...snapshot, puzzleId: "hard-9", seconds: 7 },
    );

    expect(snapshotAt(document, context)?.seconds).toBe(42);
    expect(snapshotAt(document, dailyContext("2026-11-08"))?.seconds).toBe(7);
  });

  it("replaces the snapshot a context already holds", () => {
    const document = withSnapshot(
      withSnapshot(emptyProgress(), context, snapshot),
      context,
      { ...snapshot, seconds: 99 },
    );

    expect(Object.keys(document.snapshots)).toEqual([context]);
    expect(snapshotAt(document, context)?.seconds).toBe(99);
  });

  it("drops the snapshot of a finished puzzle", () => {
    const document = withoutSnapshot(
      withSnapshot(emptyProgress(), context, snapshot),
      context,
    );

    expect(snapshotAt(document, context)).toBeNull();
  });

  it("leaves the document it was given untouched", () => {
    const before = withSnapshot(emptyProgress(), context, snapshot);

    withoutSnapshot(before, context);

    expect(snapshotAt(before, context)).toEqual(snapshot);
  });
});
