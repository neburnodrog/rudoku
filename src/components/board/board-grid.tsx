"use client";

import { useEffect, useRef } from "react";
import { SIZE } from "@/engine/board";
import type { CellState } from "@/store/board-state";
import { BoardCell, type CellHighlight } from "./board-cell";

export function BoardGrid({
  cells,
  highlightAt,
  colorblind,
  markConflicts,
  onSelect,
  onKeyDown,
  onEnter,
}: {
  cells: readonly CellState[];
  highlightAt: (index: number) => CellHighlight;
  colorblind: boolean;
  markConflicts: boolean;
  onSelect: (index: number) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
  /** Focus entering the grid makes its focusable cell the selected one, so the
   *  first arrow press moves instead of being spent on selecting. */
  onEnter: () => void;
}) {
  const grid = useRef<HTMLDivElement>(null);

  // The roving tabindex has to follow the selection, or arrow keys move the
  // selection while focus stays behind on the cell the player last clicked.
  useEffect(() => {
    const root = grid.current;
    if (!root || !root.contains(document.activeElement)) return;
    root.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  });

  return (
    <div
      ref={grid}
      role="grid"
      aria-label="Sudoku board"
      className="board-grid"
      onFocus={onEnter}
      onKeyDown={onKeyDown}
    >
      {Array.from({ length: SIZE }, (_, row) => (
        <div role="row" key={row} className="contents">
          {Array.from({ length: SIZE }, (_, col) => {
            const index = row * SIZE + col;
            const cell = cells[index];
            if (!cell) return null;
            return (
              <BoardCell
                key={index}
                index={index}
                cell={cell}
                highlight={highlightAt(index)}
                colorblind={colorblind}
                markConflicts={markConflicts}
                onSelect={onSelect}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
