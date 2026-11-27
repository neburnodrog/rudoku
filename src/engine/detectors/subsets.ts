import { DIGITS, houseCells, type BoardView } from "../board";
import type { CellRef, Candidate, Digit, HouseRef } from "../types";

export function combinations<T>(items: readonly T[], size: number): T[][] {
  if (size === 0) return [[]];
  const out: T[][] = [];
  for (let i = 0; i <= items.length - size; i += 1) {
    const head = items[i];
    if (head === undefined) continue;
    for (const tail of combinations(items.slice(i + 1), size - 1)) {
      out.push([head, ...tail]);
    }
  }
  return out;
}

/** Cells of the house that still hold the digit as a candidate. */
export function homesFor(
  view: BoardView,
  house: HouseRef,
  digit: Digit,
): CellRef[] {
  return houseCells(house).filter((cell) =>
    view.candidatesAt(cell).includes(digit),
  );
}

/** Digits no cell of the house has placed yet. */
export function openDigits(view: BoardView, house: HouseRef): Digit[] {
  const cells = houseCells(house);
  return DIGITS.filter((digit) => !cells.some((cell) => view.digitAt(cell) === digit));
}

export function candidatesOf(view: BoardView, cells: readonly CellRef[]): Candidate[] {
  return cells.flatMap((cell) =>
    view.candidatesAt(cell).map((digit) => ({ cell, digit })),
  );
}
