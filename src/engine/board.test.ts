import { describe, expect, it } from "vitest";
import { BOARDS } from "./boards.fixture";
import { formatBoard, isComplete, isLegal, parseBoard } from "./board";

describe("parsing a givens string", () => {
  it("round-trips through formatting", () => {
    expect(formatBoard(parseBoard(BOARDS.easy))).toBe(
      BOARDS.easy.replace(/0/g, "."),
    );
  });

  it("treats 0 and . as the same empty marker", () => {
    const zeros = parseBoard(BOARDS.easy);
    const dots = parseBoard(BOARDS.easy.replace(/0/g, "."));

    expect(formatBoard(zeros)).toBe(formatBoard(dots));
  });

  it("rejects a string of the wrong length", () => {
    expect(() => parseBoard("123")).toThrow(/81 cells/);
  });
});

describe("board legality", () => {
  it("accepts a board with no repeated digit in any house", () => {
    expect(isLegal(parseBoard(BOARDS.easy))).toBe(true);
  });

  it("rejects a board that repeats a digit in a house", () => {
    expect(isLegal(parseBoard(BOARDS.illegalGivens))).toBe(false);
  });

  it("separates complete from legal", () => {
    const board = parseBoard(BOARDS.filledButIllegal);

    expect(isComplete(board)).toBe(true);
    expect(isLegal(board)).toBe(false);
  });
});
