import type {
  CellRef,
  Digit,
  HouseKind,
  HouseRef,
  Placement,
} from "./types";

export const SIZE = 9;
export const CELL_COUNT = SIZE * SIZE;
export const DIGITS: readonly Digit[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export type Board = {
  readonly digits: readonly (Digit | null)[];
  readonly givens: readonly boolean[];
};

/** A candidate removed by a detector, keyed so eliminations survive across
 *  ladder steps even though candidates are otherwise derived from digits. */
export type EliminationSet = ReadonlySet<string>;

export function eliminationKey(cell: CellRef, digit: Digit): string {
  return `${cellIndex(cell)}:${digit}`;
}

export type BoardView = {
  readonly board: Board;
  digitAt(cell: CellRef): Digit | null;
  /** True candidates derived from placed digits, never from player annotations. */
  candidatesAt(cell: CellRef): readonly Digit[];
  emptyCells(): readonly CellRef[];
  /** Filled and legal. A filled board with a duplicate in a house is not solved. */
  isSolved(): boolean;
};

export function cellIndex(cell: CellRef): number {
  return cell.row * SIZE + cell.col;
}

export function cellAt(index: number): CellRef {
  return { row: Math.floor(index / SIZE), col: index % SIZE };
}

export function boxIndexOf(cell: CellRef): number {
  return Math.floor(cell.row / 3) * 3 + Math.floor(cell.col / 3);
}

export function housesOf(cell: CellRef): HouseRef[] {
  return [
    { kind: "row", index: cell.row },
    { kind: "column", index: cell.col },
    { kind: "box", index: boxIndexOf(cell) },
  ];
}

export function houseCells(house: HouseRef): CellRef[] {
  const cells: CellRef[] = [];
  if (house.kind === "row") {
    for (let col = 0; col < SIZE; col += 1) cells.push({ row: house.index, col });
    return cells;
  }
  if (house.kind === "column") {
    for (let row = 0; row < SIZE; row += 1) cells.push({ row, col: house.index });
    return cells;
  }
  const rowStart = Math.floor(house.index / 3) * 3;
  const colStart = (house.index % 3) * 3;
  for (let row = rowStart; row < rowStart + 3; row += 1) {
    for (let col = colStart; col < colStart + 3; col += 1) cells.push({ row, col });
  }
  return cells;
}

/** Rows, then columns, then boxes. Detectors scan in this order so that a
 *  detection is deterministic and a test can name the house it expects. */
export const HOUSE_KIND_ORDER: readonly HouseKind[] = ["row", "column", "box"];

export function allHouses(): HouseRef[] {
  return HOUSE_KIND_ORDER.flatMap((kind) =>
    Array.from({ length: SIZE }, (_, index) => ({ kind, index })),
  );
}

export function sameCell(a: CellRef, b: CellRef): boolean {
  return a.row === b.row && a.col === b.col;
}

export function peersOf(cell: CellRef): CellRef[] {
  const seen = new Set<number>();
  const peers: CellRef[] = [];
  for (const house of housesOf(cell)) {
    for (const candidate of houseCells(house)) {
      if (sameCell(candidate, cell)) continue;
      const index = cellIndex(candidate);
      if (seen.has(index)) continue;
      seen.add(index);
      peers.push(candidate);
    }
  }
  return peers;
}

const EMPTY_MARKERS = new Set([".", "0", "-"]);

/** Builds a board from an 81-character string. Filled cells become givens. */
export function parseBoard(givens: string): Board {
  const cleaned = givens.replace(/\s/g, "");
  if (cleaned.length !== CELL_COUNT) {
    throw new Error(
      `A board needs ${CELL_COUNT} cells, got ${cleaned.length}.`,
    );
  }
  const digits: (Digit | null)[] = [];
  const givenFlags: boolean[] = [];
  for (const char of cleaned) {
    if (EMPTY_MARKERS.has(char)) {
      digits.push(null);
      givenFlags.push(false);
      continue;
    }
    const value = Number(char);
    if (!Number.isInteger(value) || value < 1 || value > 9) {
      throw new Error(`"${char}" is not a digit or an empty marker.`);
    }
    digits.push(value as Digit);
    givenFlags.push(true);
  }
  return { digits, givens: givenFlags };
}

export function formatBoard(board: Board): string {
  return board.digits.map((digit) => digit ?? ".").join("");
}

export function withPlacement(board: Board, placement: Placement): Board {
  const digits = [...board.digits];
  digits[cellIndex(placement.cell)] = placement.digit;
  return { digits, givens: board.givens };
}

/** True when no house holds the same digit twice. Says nothing about whether
 *  the board is finished. */
export function isLegal(board: Board): boolean {
  for (const house of allHouses()) {
    const seen = new Set<Digit>();
    for (const cell of houseCells(house)) {
      const digit = board.digits[cellIndex(cell)];
      if (digit == null) continue;
      if (seen.has(digit)) return false;
      seen.add(digit);
    }
  }
  return true;
}

export function isComplete(board: Board): boolean {
  return board.digits.every((digit) => digit != null);
}

export function createView(
  board: Board,
  eliminated: EliminationSet = new Set(),
): BoardView {
  const candidates = new Map<number, readonly Digit[]>();

  const digitAt = (cell: CellRef): Digit | null =>
    board.digits[cellIndex(cell)] ?? null;

  return {
    board,
    digitAt,
    candidatesAt(cell: CellRef): readonly Digit[] {
      const index = cellIndex(cell);
      const cached = candidates.get(index);
      if (cached) return cached;
      if (digitAt(cell) !== null) {
        candidates.set(index, []);
        return [];
      }
      const taken = new Set<Digit>();
      for (const peer of peersOf(cell)) {
        const digit = digitAt(peer);
        if (digit !== null) taken.add(digit);
      }
      const open = DIGITS.filter(
        (digit) => !taken.has(digit) && !eliminated.has(eliminationKey(cell, digit)),
      );
      candidates.set(index, open);
      return open;
    },
    emptyCells(): readonly CellRef[] {
      const cells: CellRef[] = [];
      for (let index = 0; index < CELL_COUNT; index += 1) {
        if (board.digits[index] == null) cells.push(cellAt(index));
      }
      return cells;
    },
    isSolved(): boolean {
      return isComplete(board) && isLegal(board);
    },
  };
}
