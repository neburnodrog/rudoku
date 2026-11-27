import { describe, expect, it } from "vitest";
import { BOARDS } from "./boards.fixture";
import { parseBoard } from "./board";
import { findNextMove } from "./ladder";

/**
 * Seam 1. The unit is the ladder, never a single detector, so a tier 4
 * detector added later changes no test here.
 */
describe("full house", () => {
  it("places the last digit of a house", () => {
    const detection = findNextMove(parseBoard(BOARDS.fullHouse));

    expect(detection).toEqual({
      technique: "full-house",
      tier: 1,
      houses: [{ kind: "row", index: 0 }],
      causeCells: [{ row: 0, col: 0 }],
      causeCandidates: [{ cell: { row: 0, col: 0 }, digit: 5 }],
      placements: [{ cell: { row: 0, col: 0 }, digit: 5 }],
      eliminations: [],
    });
  });

  it("is not reported when the house has two empty cells", () => {
    const detection = findNextMove(parseBoard(BOARDS.fullHouseNearMiss));

    expect(detection?.technique).not.toBe("full-house");
    expect(detection?.technique).toBe("naked-single");
  });
});

describe("naked single", () => {
  it("places the only candidate a cell has left", () => {
    const detection = findNextMove(parseBoard(BOARDS.nakedSingle));

    expect(detection).toEqual({
      technique: "naked-single",
      tier: 1,
      houses: [{ kind: "box", index: 0 }],
      causeCells: [{ row: 0, col: 0 }],
      causeCandidates: [{ cell: { row: 0, col: 0 }, digit: 5 }],
      placements: [{ cell: { row: 0, col: 0 }, digit: 5 }],
      eliminations: [],
    });
  });

  it("is not reported when every cell still holds two or more candidates", () => {
    const detection = findNextMove(parseBoard(BOARDS.hiddenSingle));

    expect(detection?.technique).not.toBe("naked-single");
  });
});

describe("hidden single", () => {
  it("places a digit that fits in only one cell of a house", () => {
    const detection = findNextMove(parseBoard(BOARDS.hiddenSingle));

    expect(detection).toEqual({
      technique: "hidden-single",
      tier: 1,
      houses: [{ kind: "row", index: 1 }],
      causeCells: [{ row: 1, col: 7 }],
      causeCandidates: [{ cell: { row: 1, col: 7 }, digit: 4 }],
      placements: [{ cell: { row: 1, col: 7 }, digit: 4 }],
      eliminations: [],
    });
  });

  it("is not reported when every digit still fits in two or more cells", () => {
    const detection = findNextMove(parseBoard(BOARDS.tierOneStuck));

    expect(detection?.technique).not.toBe("hidden-single");
    expect(detection?.tier).toBe(2);
  });
});

describe("the ladder", () => {
  it("returns the cheapest technique that explains the board", () => {
    // The same board carries a full house and many naked singles.
    const detection = findNextMove(parseBoard(BOARDS.fullHouse));

    expect(detection?.tier).toBe(1);
    expect(detection?.technique).toBe("full-house");
  });

  it("reports nothing rather than guessing when no technique applies", () => {
    expect(findNextMove(parseBoard(BOARDS.tierTwoStuck))).toBeNull();
  });
});
