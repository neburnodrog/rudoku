import { describe, expect, it } from "vitest";
import type { CellState } from "@/store/board-state";
import { cellLabel } from "./board-cell";

const empty: CellState = { given: false, entry: null, annotations: [] };

describe("a cell's accessible name", () => {
  it("carries row, column, value, and entry status", () => {
    expect(cellLabel(11, { ...empty, entry: 4 }, false)).toBe(
      "Row 2, column 3, 4, entry",
    );
  });

  it("names a given as a given", () => {
    expect(cellLabel(0, { given: true, entry: 9, annotations: [] }, false)).toBe(
      "Row 1, column 1, 9, given",
    );
  });

  it("reads out the annotations in an empty cell", () => {
    expect(cellLabel(0, { ...empty, annotations: [1, 4] }, false)).toBe(
      "Row 1, column 1, empty, annotations 1 4",
    );
  });

  it("names a conflict", () => {
    expect(cellLabel(0, { ...empty, entry: 3 }, true)).toContain("conflict");
  });

  it("names a wrong digit only when mistake feedback marks it", () => {
    const cell: CellState = { ...empty, entry: 3 };

    expect(cellLabel(0, cell, false, true)).toContain("wrong");
    expect(cellLabel(0, cell, false, false)).not.toContain("wrong");
  });
});
