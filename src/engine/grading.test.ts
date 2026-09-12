import { describe, expect, it } from "vitest";
import { BOARDS } from "./boards.fixture";
import { parseBoard } from "./board";
import { grade } from "./ladder";

describe("grading", () => {
  it("grades a board that falls to naked singles as easy, not hard", () => {
    const grading = grade(parseBoard(BOARDS.easy));

    expect(grading.solved).toBe(true);
    expect(grading.hardestTechnique).toBe("naked-single");
    expect(grading.difficulty).toBe("easy");
  });

  it("grades a board that needs a hidden single as medium", () => {
    const grading = grade(parseBoard(BOARDS.medium));

    expect(grading.solved).toBe(true);
    expect(grading.hardestTechnique).toBe("hidden-single");
    expect(grading.difficulty).toBe("medium");
  });

  it("reports the hardest technique used, not the last one", () => {
    const grading = grade(parseBoard(BOARDS.medium));

    expect(grading.techniquesUsed).toEqual([
      "full-house",
      "naked-single",
      "hidden-single",
    ]);
  });

  it("reports a board the ladder cannot finish as unsolved with no difficulty", () => {
    const grading = grade(parseBoard(BOARDS.beyondTierOne));

    expect(grading.solved).toBe(false);
    expect(grading.difficulty).toBeNull();
  });
});

describe("grading an illegal board", () => {
  it("does not call a filled board with a repeated digit solved", () => {
    const grading = grade(parseBoard(BOARDS.filledButIllegal));

    expect(grading.solved).toBe(false);
    expect(grading.difficulty).toBeNull();
  });
});
