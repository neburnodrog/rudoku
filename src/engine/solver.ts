import { analyze } from "sudoku-core";
import { CELL_COUNT, formatBoard, isLegal, type Board } from "./board";
import type { Digit } from "./types";

function fits(digits: readonly (Digit | null)[], index: number, digit: Digit): boolean {
  const row = Math.floor(index / 9);
  const col = index % 9;
  for (let offset = 0; offset < 9; offset += 1) {
    if (digits[row * 9 + offset] === digit) return false;
    if (digits[offset * 9 + col] === digit) return false;
  }
  const rowStart = row - (row % 3);
  const colStart = col - (col % 3);
  for (let r = rowStart; r < rowStart + 3; r += 1) {
    for (let c = colStart; c < colStart + 3; c += 1) {
      if (digits[r * 9 + c] === digit) return false;
    }
  }
  return true;
}

function fill(digits: (Digit | null)[], from: number): boolean {
  for (let index = from; index < CELL_COUNT; index += 1) {
    if (digits[index] != null) continue;
    for (let digit = 1 as Digit; digit <= 9; digit = (digit + 1) as Digit) {
      if (!fits(digits, index, digit)) continue;
      digits[index] = digit;
      if (fill(digits, index + 1)) return true;
      digits[index] = null;
    }
    return false;
  }
  return true;
}

/**
 * Returns one solution, or null when the board contradicts itself.
 *
 * sudoku-core's `solve` is not a brute solver: it applies its own strategy list
 * and reports no solution for any board past that list, so the backtracker
 * lives here. Its technique steps are unused too, because they name affected
 * cells but not cause cells and a teaching hint needs cause cells.
 */
export function solveBrute(board: Board): Board | null {
  if (!isLegal(board)) return null;
  const digits = [...board.digits];
  if (!fill(digits, 0)) return null;
  return { digits, givens: board.givens };
}

/**
 * sudoku-core is adopted for the uniqueness check, which counts solutions by
 * backtracking. It never checks the digits already on the board, so an illegal
 * board is rejected here before it reaches the count.
 */
export function hasUniqueSolution(board: Board): boolean {
  if (!isLegal(board)) return false;
  return (
    analyze(board.digits.map((digit) => digit ?? null)).hasUniqueSolution === true
  );
}

export function solutionString(board: Board): string | null {
  const solved = solveBrute(board);
  return solved ? formatBoard(solved) : null;
}
