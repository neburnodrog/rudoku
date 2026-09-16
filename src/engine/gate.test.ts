import { describe, expect, it } from "vitest";
import { BOARDS } from "./boards.fixture";
import { parseBoard } from "./board";
import { gate } from "./gate";

describe("the dataset gate", () => {
  it("accepts a board that meets its difficulty and reports what the record needs", () => {
    const result = gate(parseBoard(BOARDS.easy), "easy");

    expect(result).toEqual({
      accepted: true,
      hardestTechnique: "naked-single",
      solution:
        "534678912672195348198342567859761423426853791713924856961537284287419635345286179",
    });
  });

  it("tells a board with no solution apart from a board with several", () => {
    const result = gate(parseBoard(BOARDS.illegalGivens), "easy");

    expect(result).toEqual({ accepted: false, reason: "no-solution" });
  });

  it("rejects a board with more than one solution", () => {
    const result = gate(parseBoard(BOARDS.notUnique), "easy");

    expect(result).toEqual({ accepted: false, reason: "not-unique" });
  });

  it("rejects a board the ladder cannot solve without guessing", () => {
    const result = gate(parseBoard(BOARDS.beyondTierOne), "expert");

    expect(result).toEqual({ accepted: false, reason: "not-ladder-solvable" });
  });

  it("rejects a board that does not require its difficulty's criterion", () => {
    const result = gate(parseBoard(BOARDS.medium), "easy");

    expect(result).toEqual({ accepted: false, reason: "wrong-difficulty" });
  });
});
