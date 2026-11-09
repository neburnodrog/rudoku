"use client";

import { cellAt } from "@/engine/board";
import type { Digit } from "@/engine/types";
import type { CellState } from "@/store/board-state";

export type CellHighlight = {
  selected: boolean;
  /** The one cell in the grid that Tab reaches. */
  focusable: boolean;
  peer: boolean;
  sameDigit: boolean;
  conflict: boolean;
  /** An entry the solution contradicts, shown only with mistake feedback on. */
  mistake: boolean;
};

export function cellLabel(
  index: number,
  cell: CellState,
  conflict: boolean,
  mistake = false,
): string {
  const { row, col } = cellAt(index);
  const parts = [`Row ${row + 1}`, `column ${col + 1}`];
  if (cell.entry !== null) {
    parts.push(String(cell.entry));
    parts.push(cell.given ? "given" : "entry");
  } else if (cell.annotations.length > 0) {
    parts.push(`empty, annotations ${cell.annotations.join(" ")}`);
  } else {
    parts.push("empty");
  }
  if (conflict) parts.push("conflict");
  if (mistake) parts.push("wrong");
  return parts.join(", ");
}

const DIGITS: readonly Digit[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function BoardCell({
  index,
  cell,
  highlight,
  colorblind,
  markConflicts,
  onSelect,
}: {
  index: number;
  cell: CellState;
  highlight: CellHighlight;
  colorblind: boolean;
  /** Off leaves a repeating digit unreddened. The cell still names the
   *  conflict, so the status line and the screen reader keep reporting it. */
  markConflicts: boolean;
  onSelect: (index: number) => void;
}) {
  const { row, col } = cellAt(index);
  const classes = ["board-cell"];
  if (col % 3 === 2 && col !== 8) classes.push("board-cell-right");
  if (row % 3 === 2 && row !== 8) classes.push("board-cell-bottom");
  if (highlight.peer && !highlight.selected) classes.push("board-cell-peer");
  if (highlight.sameDigit && !highlight.selected) classes.push("board-cell-same");
  if (highlight.conflict && markConflicts) classes.push("board-cell-conflict");
  if (highlight.mistake) classes.push("board-cell-mistake");
  if (highlight.selected) classes.push("board-cell-selected");
  if (cell.given) classes.push("board-cell-given");
  else if (cell.entry !== null) classes.push("board-cell-entry");
  if (colorblind) classes.push("board-cell-marked");

  return (
    <div
      role="gridcell"
      aria-label={cellLabel(index, cell, highlight.conflict, highlight.mistake)}
      aria-selected={highlight.selected}
      tabIndex={highlight.focusable ? 0 : -1}
      data-index={index}
      className={classes.join(" ")}
      onPointerDown={() => onSelect(index)}
    >
      {cell.entry !== null ? (
        <span>{cell.entry}</span>
      ) : cell.annotations.length > 0 ? (
        <span aria-hidden className="board-annotations">
          {DIGITS.map((digit) => (
            <span key={digit}>{cell.annotations.includes(digit) ? digit : ""}</span>
          ))}
        </span>
      ) : null}
    </div>
  );
}
