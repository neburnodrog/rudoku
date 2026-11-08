import { describe, expect, it } from "vitest";
import type { Lesson } from "@/config/lessons";
import {
  dailyContext,
  emptyProgress,
  freePlayContext,
  withLastDifficulty,
  withSnapshot,
  type ProgressDocument,
  type Snapshot,
} from "./progress";
import { resumeTarget, todayKey } from "./resume";

const TODAY = "2026-11-08";

const SNAPSHOT: Snapshot = {
  puzzleId: "easy-1",
  givens: ".".repeat(81),
  entries: ".".repeat(81),
  annotations: ",".repeat(80),
  seconds: 30,
  hints: 0,
};

const LESSONS: readonly Lesson[] = [
  { slug: "naked-single", title: "Naked single" },
  { slug: "hidden-single", title: "Hidden single" },
];

const target = (document: ProgressDocument, lessons = LESSONS) =>
  resumeTarget(document, { today: TODAY, lessons });

describe("the resume target", () => {
  it("prefers today's daily over free play", () => {
    const document = withSnapshot(
      withSnapshot(emptyProgress(), freePlayContext("easy"), SNAPSHOT),
      dailyContext(TODAY),
      SNAPSHOT,
    );

    expect(target(document)).toEqual({
      label: "Resume today's daily",
      href: "/daily",
    });
  });

  it("ignores a daily snapshot from another day", () => {
    const document = withSnapshot(
      emptyProgress(),
      dailyContext("2026-11-07"),
      SNAPSHOT,
    );

    expect(target(document)?.href).toBe("/lessons/naked-single");
  });

  it("prefers free play over the next lesson", () => {
    const document = withSnapshot(
      emptyProgress(),
      freePlayContext("hard"),
      SNAPSHOT,
    );

    expect(target(document)).toEqual({
      label: "Resume Hard free play",
      href: "/play/hard",
    });
  });

  it("picks the last played difficulty when several hold a snapshot", () => {
    const document = withLastDifficulty(
      withSnapshot(
        withSnapshot(emptyProgress(), freePlayContext("easy"), SNAPSHOT),
        freePlayContext("expert"),
        SNAPSHOT,
      ),
      "expert",
    );

    expect(target(document)?.href).toBe("/play/expert");
  });

  it("sends a player with no progress to the first lesson", () => {
    expect(target(emptyProgress())).toEqual({
      label: "Start Naked single",
      href: "/lessons/naked-single",
    });
  });

  it("skips a lesson with a practice puzzle solved", () => {
    const document: ProgressDocument = {
      ...emptyProgress(),
      lessons: { "naked-single": { "practice-1": { seconds: 60, hints: 0 } } },
    };

    expect(target(document)?.href).toBe("/lessons/hidden-single");
  });

  it("renders nothing when every branch is empty", () => {
    const document: ProgressDocument = {
      ...emptyProgress(),
      lessons: {
        "naked-single": { "practice-1": { seconds: 60, hints: 0 } },
        "hidden-single": { "practice-1": { seconds: 60, hints: 0 } },
      },
    };

    expect(target(document)).toBeNull();
  });

  it("falls through to nothing while no lessons ship", () => {
    expect(target(emptyProgress(), [])).toBeNull();
  });
});

describe("today's key", () => {
  it("is the local date, not the UTC one", () => {
    expect(todayKey(new Date(2026, 10, 8, 23, 30))).toBe("2026-11-08");
  });

  it("pads a single-digit month and day", () => {
    expect(todayKey(new Date(2027, 0, 3))).toBe("2027-01-03");
  });
});
