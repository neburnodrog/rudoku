import { describe, expect, it } from "vitest";
import { BOARDS, HIDDEN_TRIPLE_ELIMINATIONS } from "./boards.fixture";
import { eliminationKey, parseBoard } from "./board";
import { findNextMove, grade } from "./ladder";
import type { Digit } from "./types";

/**
 * Seam 1 again. The unit is the ladder, never a single detector. A near-miss
 * test only means something when the ladder reaches that rung, so each one
 * runs on a board where the reported technique ranks later than the technique
 * under test, or where the ladder reports nothing at all.
 */

const hiddenTripleEliminations = new Set(
  HIDDEN_TRIPLE_ELIMINATIONS.map(([row, col, digit]) =>
    eliminationKey({ row, col }, digit as Digit),
  ),
);

describe("pointing", () => {
  it("clears a digit from the line its box confines it to", () => {
    const detection = findNextMove(parseBoard(BOARDS.pointing));

    expect(detection).toEqual({
      technique: "pointing",
      tier: 2,
      houses: [
        { kind: "box", index: 1 },
        { kind: "column", index: 5 },
      ],
      causeCells: [
        { row: 1, col: 5 },
        { row: 2, col: 5 },
      ],
      causeCandidates: [
        { cell: { row: 1, col: 5 }, digit: 9 },
        { cell: { row: 2, col: 5 }, digit: 9 },
      ],
      placements: [],
      eliminations: [{ cell: { row: 7, col: 5 }, digit: 9 }],
    });
  });

  it("is not reported when the digit spans two lines of its box", () => {
    const detection = findNextMove(parseBoard(BOARDS.nakedPair));

    expect(detection?.technique).not.toBe("pointing");
    expect(detection?.technique).toBe("naked-pair");
  });
});

describe("claiming", () => {
  it("clears a digit from the box its line confines it to", () => {
    const detection = findNextMove(parseBoard(BOARDS.claiming));

    expect(detection).toEqual({
      technique: "claiming",
      tier: 2,
      houses: [
        { kind: "column", index: 2 },
        { kind: "box", index: 0 },
      ],
      causeCells: [
        { row: 0, col: 2 },
        { row: 1, col: 2 },
      ],
      causeCandidates: [
        { cell: { row: 0, col: 2 }, digit: 2 },
        { cell: { row: 1, col: 2 }, digit: 2 },
      ],
      placements: [],
      eliminations: [
        { cell: { row: 0, col: 1 }, digit: 2 },
        { cell: { row: 1, col: 1 }, digit: 2 },
      ],
    });
  });

  it("is not reported when the digit spans two boxes of its line", () => {
    const detection = findNextMove(parseBoard(BOARDS.nakedPair));

    expect(detection?.technique).not.toBe("claiming");
  });
});

describe("naked pair", () => {
  it("clears both digits of the pair from the rest of the house", () => {
    const detection = findNextMove(parseBoard(BOARDS.nakedPair));

    expect(detection).toEqual({
      technique: "naked-pair",
      tier: 2,
      houses: [{ kind: "column", index: 6 }],
      causeCells: [
        { row: 1, col: 6 },
        { row: 8, col: 6 },
      ],
      causeCandidates: [
        { cell: { row: 1, col: 6 }, digit: 1 },
        { cell: { row: 1, col: 6 }, digit: 2 },
        { cell: { row: 8, col: 6 }, digit: 1 },
        { cell: { row: 8, col: 6 }, digit: 2 },
      ],
      placements: [],
      eliminations: [
        { cell: { row: 3, col: 6 }, digit: 1 },
        { cell: { row: 3, col: 6 }, digit: 2 },
        { cell: { row: 5, col: 6 }, digit: 1 },
        { cell: { row: 6, col: 6 }, digit: 1 },
        { cell: { row: 6, col: 6 }, digit: 2 },
      ],
    });
  });

  it("is not reported when two cells spread over three digits", () => {
    const detection = findNextMove(parseBoard(BOARDS.hiddenPair));

    expect(detection?.technique).not.toBe("naked-pair");
    expect(detection?.technique).toBe("hidden-pair");
  });
});

describe("hidden pair", () => {
  it("clears every other candidate from the two cells the pair owns", () => {
    const detection = findNextMove(parseBoard(BOARDS.hiddenPair));

    expect(detection).toEqual({
      technique: "hidden-pair",
      tier: 2,
      houses: [{ kind: "column", index: 5 }],
      causeCells: [
        { row: 0, col: 5 },
        { row: 1, col: 5 },
      ],
      causeCandidates: [
        { cell: { row: 0, col: 5 }, digit: 7 },
        { cell: { row: 0, col: 5 }, digit: 9 },
        { cell: { row: 1, col: 5 }, digit: 7 },
        { cell: { row: 1, col: 5 }, digit: 9 },
      ],
      placements: [],
      eliminations: [
        { cell: { row: 0, col: 5 }, digit: 3 },
        { cell: { row: 0, col: 5 }, digit: 4 },
        { cell: { row: 0, col: 5 }, digit: 6 },
        { cell: { row: 1, col: 5 }, digit: 3 },
        { cell: { row: 1, col: 5 }, digit: 4 },
        { cell: { row: 1, col: 5 }, digit: 8 },
      ],
    });
  });

  it("is not reported when two digits spread over three cells", () => {
    const detection = findNextMove(parseBoard(BOARDS.tierTwoStuck));

    expect(detection).toBeNull();
  });
});

describe("naked triple", () => {
  it("clears all three digits from the rest of the house", () => {
    const detection = findNextMove(parseBoard(BOARDS.nakedTriple));

    expect(detection).toEqual({
      technique: "naked-triple",
      tier: 2,
      houses: [{ kind: "row", index: 8 }],
      causeCells: [
        { row: 8, col: 0 },
        { row: 8, col: 1 },
        { row: 8, col: 5 },
      ],
      causeCandidates: [
        { cell: { row: 8, col: 0 }, digit: 3 },
        { cell: { row: 8, col: 0 }, digit: 7 },
        { cell: { row: 8, col: 0 }, digit: 9 },
        { cell: { row: 8, col: 1 }, digit: 3 },
        { cell: { row: 8, col: 1 }, digit: 7 },
        { cell: { row: 8, col: 5 }, digit: 3 },
        { cell: { row: 8, col: 5 }, digit: 9 },
      ],
      placements: [],
      eliminations: [
        { cell: { row: 8, col: 3 }, digit: 3 },
        { cell: { row: 8, col: 3 }, digit: 9 },
        { cell: { row: 8, col: 6 }, digit: 3 },
        { cell: { row: 8, col: 6 }, digit: 9 },
        { cell: { row: 8, col: 7 }, digit: 9 },
        { cell: { row: 8, col: 8 }, digit: 9 },
      ],
    });
  });

  it("is not reported when three cells spread over four digits", () => {
    const detection = findNextMove(parseBoard(BOARDS.tierTwoStuck));

    expect(detection).toBeNull();
  });
});

describe("hidden triple", () => {
  it("clears every other candidate from the three cells the triple owns", () => {
    const detection = findNextMove(
      parseBoard(BOARDS.hiddenTriple),
      hiddenTripleEliminations,
    );

    expect(detection).toEqual({
      technique: "hidden-triple",
      tier: 2,
      houses: [{ kind: "row", index: 1 }],
      causeCells: [
        { row: 1, col: 0 },
        { row: 1, col: 5 },
        { row: 1, col: 7 },
      ],
      causeCandidates: [
        { cell: { row: 1, col: 0 }, digit: 1 },
        { cell: { row: 1, col: 0 }, digit: 9 },
        { cell: { row: 1, col: 5 }, digit: 7 },
        { cell: { row: 1, col: 5 }, digit: 9 },
        { cell: { row: 1, col: 7 }, digit: 1 },
        { cell: { row: 1, col: 7 }, digit: 7 },
      ],
      placements: [],
      eliminations: [
        { cell: { row: 1, col: 0 }, digit: 3 },
        { cell: { row: 1, col: 0 }, digit: 8 },
      ],
    });
  });

  it("is not reported when three digits spread over four cells", () => {
    const detection = findNextMove(parseBoard(BOARDS.tierTwoStuck));

    expect(detection).toBeNull();
  });
});

describe("the tier 2 rungs", () => {
  it("places nothing and only clears candidates", () => {
    const boards = [
      BOARDS.pointing,
      BOARDS.claiming,
      BOARDS.nakedPair,
      BOARDS.hiddenPair,
      BOARDS.nakedTriple,
    ];

    for (const givens of boards) {
      const detection = findNextMove(parseBoard(givens));
      expect(detection?.tier).toBe(2);
      expect(detection?.placements).toEqual([]);
      expect(detection?.eliminations.length).toBeGreaterThan(0);
    }
  });
});

describe("grading with tier 2", () => {
  it("grades a board that needs a subset as hard", () => {
    const grading = grade(parseBoard(BOARDS.hard));

    expect(grading.solved).toBe(true);
    expect(grading.difficulty).toBe("hard");
    expect(grading.hardestTechnique).toBe("naked-pair");
  });

  it("does not grade a board that falls to singles as hard", () => {
    const grading = grade(parseBoard(BOARDS.medium));

    expect(grading.difficulty).toBe("medium");
    expect(grading.techniquesUsed).not.toContain("naked-pair");
  });
});
