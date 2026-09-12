import { describe, expect, it } from "vitest";
import { BOARDS } from "./boards.fixture";
import { formatBoard, parseBoard } from "./board";
import { hasUniqueSolution, solveBrute } from "./solver";

describe("brute solving", () => {
  it("finishes a board the ladder cannot", () => {
    const solved = solveBrute(parseBoard(BOARDS.beyondTierOne));

    expect(solved).not.toBeNull();
    expect(formatBoard(solved!)).toBe(
      "534678912672195348198342567859761423426853791713924856961537284287419635345286179",
    );
  });
});

describe("uniqueness", () => {
  it("accepts a board with one solution", () => {
    expect(hasUniqueSolution(parseBoard(BOARDS.easy))).toBe(true);
  });

  it("rejects a board with more than one solution", () => {
    expect(hasUniqueSolution(parseBoard(BOARDS.notUnique))).toBe(false);
  });
});

describe("illegal boards", () => {
  it("does not solve a filled board that repeats a digit in a house", () => {
    expect(solveBrute(parseBoard(BOARDS.filledButIllegal))).toBeNull();
  });

  it("does not search a board whose givens already conflict", () => {
    expect(solveBrute(parseBoard(BOARDS.illegalGivens))).toBeNull();
  });

  it("reports no unique solution for a board whose givens conflict", () => {
    expect(hasUniqueSolution(parseBoard(BOARDS.illegalGivens))).toBe(false);
    expect(hasUniqueSolution(parseBoard(BOARDS.filledButIllegal))).toBe(false);
  });
});
