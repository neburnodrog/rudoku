import { beforeEach, describe, expect, it } from "vitest";
import {
  PROGRESS_VERSION,
  STORAGE_KEY,
  emptyProgress,
  parseProgress,
  readProgress,
  settingsOf,
  solvedIds,
  updateProgress,
  withLastDifficulty,
  withPoolRecycled,
  withSolve,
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
    expect(parseProgress("{ not json")).toEqual(emptyProgress());
  });

  it("starts empty when the stored value is not a document", () => {
    expect(parseProgress('"a string"')).toEqual(emptyProgress());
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

    expect(document.freePlay.easy?.["easy-1"]).toEqual(stats);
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
  it("has mistake feedback off by default", () => {
    expect(settingsOf(emptyProgress()).mistakeFeedback).toBe(false);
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
