import { boxIndexOf, houseCells, sameCell } from "../board";
import type { CellRef, HouseRef } from "../types";
import type { Detector } from "./detector";
import { homesFor, openDigits } from "./subsets";

function boxes(): HouseRef[] {
  return Array.from({ length: 9 }, (_, index) => ({ kind: "box", index }) as const);
}

function lines(): HouseRef[] {
  return [
    ...Array.from({ length: 9 }, (_, index) => ({ kind: "row", index }) as const),
    ...Array.from({ length: 9 }, (_, index) => ({ kind: "column", index }) as const),
  ];
}

/** The row or column every cell shares, or null when they span more than one. */
function sharedLine(cells: readonly CellRef[]): HouseRef | null {
  const first = cells[0];
  if (!first) return null;
  if (cells.every((cell) => cell.row === first.row)) {
    return { kind: "row", index: first.row };
  }
  if (cells.every((cell) => cell.col === first.col)) {
    return { kind: "column", index: first.col };
  }
  return null;
}

function outside(
  house: HouseRef,
  inside: readonly CellRef[],
): CellRef[] {
  return houseCells(house).filter(
    (cell) => !inside.some((kept) => sameCell(kept, cell)),
  );
}

/** A digit confined to one line inside a box leaves that line elsewhere. */
export const pointing: Detector = {
  technique: "pointing",
  tier: 2,
  detect(view) {
    for (const box of boxes()) {
      for (const digit of openDigits(view, box)) {
        const homes = homesFor(view, box, digit);
        if (homes.length < 2) continue;
        const line = sharedLine(homes);
        if (!line) continue;
        const eliminations = outside(line, homes)
          .filter((cell) => view.candidatesAt(cell).includes(digit))
          .map((cell) => ({ cell, digit }));
        if (eliminations.length === 0) continue;
        return {
          technique: "pointing",
          tier: 2,
          houses: [box, line],
          causeCells: homes,
          causeCandidates: homes.map((cell) => ({ cell, digit })),
          placements: [],
          eliminations,
        };
      }
    }
    return null;
  },
};

/** A digit confined to one box inside a line leaves the rest of that box. */
export const claiming: Detector = {
  technique: "claiming",
  tier: 2,
  detect(view) {
    for (const line of lines()) {
      for (const digit of openDigits(view, line)) {
        const homes = homesFor(view, line, digit);
        if (homes.length < 2) continue;
        const first = homes[0];
        if (!first) continue;
        const boxIndex = boxIndexOf(first);
        if (!homes.every((cell) => boxIndexOf(cell) === boxIndex)) continue;
        const box: HouseRef = { kind: "box", index: boxIndex };
        const eliminations = outside(box, homes)
          .filter((cell) => view.candidatesAt(cell).includes(digit))
          .map((cell) => ({ cell, digit }));
        if (eliminations.length === 0) continue;
        return {
          technique: "claiming",
          tier: 2,
          houses: [line, box],
          causeCells: homes,
          causeCandidates: homes.map((cell) => ({ cell, digit })),
          placements: [],
          eliminations,
        };
      }
    }
    return null;
  },
};
