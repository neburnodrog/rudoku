import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { CellState } from "@/store/board-state";
import { BoardCell, cellLabel, type CellHighlight } from "./board-cell";

const empty: CellState = { given: false, entry: null, annotations: [] };

const unmarked: CellHighlight = {
  selected: false,
  focusable: false,
  peer: false,
  sameDigit: false,
  conflict: false,
  mistake: false,
};

function renderCell(
  highlight: Partial<CellHighlight>,
  display: { colorblind?: boolean; markConflicts?: boolean } = {},
) {
  render(
    <BoardCell
      index={0}
      cell={{ ...empty, entry: 3 }}
      highlight={{ ...unmarked, ...highlight }}
      colorblind={display.colorblind ?? false}
      markConflicts={display.markConflicts ?? true}
      onSelect={vi.fn()}
    />,
  );
  return screen.getByRole("gridcell");
}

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

describe("what a cell draws", () => {
  it("reds a conflict while conflict marking is on", () => {
    expect(renderCell({ conflict: true })).toHaveClass("board-cell-conflict");
  });

  it("leaves a conflict unreddened while the marking is off, and still names it", () => {
    const cell = renderCell({ conflict: true }, { markConflicts: false });

    expect(cell).not.toHaveClass("board-cell-conflict");
    expect(cell).toHaveAttribute("aria-label", expect.stringContaining("conflict"));
  });

  it("carries no marks with colorblind mode off", () => {
    expect(renderCell({ sameDigit: true })).not.toHaveClass("board-cell-marked");
  });

  it("carries the marks with colorblind mode on", () => {
    expect(renderCell({ sameDigit: true }, { colorblind: true })).toHaveClass(
      "board-cell-marked",
    );
  });
});
