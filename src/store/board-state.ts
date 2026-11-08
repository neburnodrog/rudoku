import {
  CELL_COUNT,
  cellAt,
  cellIndex,
  createView,
  parseBoard,
  peersOf,
  type Board,
} from "@/engine/board";
import type { CellRef, Digit } from "@/engine/types";

export type CellState = {
  given: boolean;
  entry: Digit | null;
  /** Ascending, so two equal annotation sets are equal arrays. */
  annotations: readonly Digit[];
};

/** One grid edit. Undo applies `before`, redo applies `after`. */
export type Edit = {
  index: number;
  before: CellState;
  after: CellState;
};

export type BoardState = {
  cells: readonly CellState[];
  selected: number | null;
  /** The annotation input state. False is entry, which carries no UI name. */
  annotating: boolean;
  autoCandidates: boolean;
  /** The player's own annotations, held while auto-candidates is on. */
  manualAnnotations: readonly (readonly Digit[])[] | null;
  history: readonly Edit[];
  /** Count of applied edits. Everything past it is the forward history. */
  historyIndex: number;
  status: string;
};

export function cellName(index: number): string {
  const cell = cellAt(index);
  return `R${cell.row + 1}C${cell.col + 1}`;
}

export function createBoardState(givens: string): BoardState {
  const board = parseBoard(givens);
  const cells = board.digits.map((digit, index) => ({
    given: board.givens[index] === true,
    entry: digit,
    annotations: [] as readonly Digit[],
  }));
  return {
    cells,
    selected: null,
    annotating: false,
    autoCandidates: false,
    manualAnnotations: null,
    history: [],
    historyIndex: 0,
    status: "",
  };
}

/** What a snapshot keeps of the grid. History is deliberately absent. */
export type SavedGrid = {
  entries: string;
  annotations: string;
};

/** 81 groups of digits, comma separated. While auto-candidates is on the cells
 *  hold derived marks, so the player's own annotations are the ones saved. */
export function annotationsString(state: BoardState): string {
  const manual = state.manualAnnotations;
  return state.cells
    .map((cell, index) => (manual?.[index] ?? cell.annotations).join(""))
    .join(",");
}

export function savedGrid(state: BoardState): SavedGrid {
  return { entries: entriesString(state), annotations: annotationsString(state) };
}

function parseAnnotations(serialized: string): readonly (readonly Digit[])[] {
  const groups = serialized.split(",");
  return Array.from({ length: CELL_COUNT }, (_, index) =>
    [...(groups[index] ?? "")]
      .filter((char) => char >= "1" && char <= "9")
      .map((char) => Number(char) as Digit),
  );
}

/** A grid of the right size restores; anything else falls back to the givens,
 *  so a snapshot from an older dataset costs a resume, never the puzzle. */
export function restoreBoardState(givens: string, saved: SavedGrid): BoardState {
  const base = createBoardState(givens);
  if (saved.entries.length !== CELL_COUNT) return base;

  const annotations = parseAnnotations(saved.annotations);
  const cells = base.cells.map((cell, index) => {
    if (cell.given) return cell;
    const char = saved.entries[index] ?? ".";
    const entry = char >= "1" && char <= "9" ? (Number(char) as Digit) : null;
    return {
      ...cell,
      entry,
      annotations: entry === null ? (annotations[index] ?? []) : [],
    };
  });
  return { ...base, cells };
}

export function toEngineBoard(state: BoardState): Board {
  return {
    digits: state.cells.map((cell) => cell.entry),
    givens: state.cells.map((cell) => cell.given),
  };
}

/** Cells holding an entry that a peer already holds. Givens are never flagged:
 *  the player's entry is the one that can be wrong. */
export function conflictingCells(state: BoardState): ReadonlySet<number> {
  const conflicts = new Set<number>();
  for (let index = 0; index < CELL_COUNT; index += 1) {
    const cell = state.cells[index];
    if (!cell || cell.entry === null || cell.given) continue;
    for (const peer of peersOf(cellAt(index))) {
      if (state.cells[cellIndex(peer)]?.entry === cell.entry) {
        conflicts.add(index);
        break;
      }
    }
  }
  return conflicts;
}

/** What auto-candidates writes into every empty cell. */
export function derivedAnnotations(
  state: BoardState,
): readonly (readonly Digit[])[] {
  const view = createView(toEngineBoard(state));
  return state.cells.map((cell, index) =>
    cell.entry === null ? view.candidatesAt(cellAt(index)) : [],
  );
}

export function remainingCount(state: BoardState, digit: Digit): number {
  const placed = state.cells.filter((cell) => cell.entry === digit).length;
  return 9 - placed;
}

function withStatus(state: BoardState, status: string): BoardState {
  return { ...state, status };
}

/** Applies one cell change and records it as the newest history step. */
function commit(
  state: BoardState,
  index: number,
  after: CellState,
  status: string,
): BoardState {
  const before = state.cells[index];
  if (!before) return state;
  const cells = [...state.cells];
  cells[index] = after;
  const history = [...state.history.slice(0, state.historyIndex), {
    index,
    before,
    after,
  }];
  return {
    ...state,
    cells,
    history,
    historyIndex: history.length,
    status,
  };
}

/** Moving the selection is not a board event, so it leaves the status line
 *  showing the last thing that happened to the grid. */
export function selectCell(state: BoardState, index: number): BoardState {
  if (index < 0 || index >= CELL_COUNT) return state;
  return { ...state, selected: index };
}

export function moveSelection(
  state: BoardState,
  delta: { rows?: number; cols?: number },
  toEdge = false,
): BoardState {
  if (state.selected === null) return selectCell(state, 0);

  const from: CellRef = cellAt(state.selected);
  const rows = delta.rows ?? 0;
  const cols = delta.cols ?? 0;
  const clamp = (value: number) => Math.min(8, Math.max(0, value));
  const target: CellRef = toEdge
    ? {
        row: rows === 0 ? from.row : clamp(rows > 0 ? 8 : 0),
        col: cols === 0 ? from.col : clamp(cols > 0 ? 8 : 0),
      }
    : { row: clamp(from.row + rows), col: clamp(from.col + cols) };

  return selectCell(state, cellIndex(target));
}

export function toggleAnnotating(state: BoardState): BoardState {
  if (state.autoCandidates) {
    return withStatus(
      state,
      "Auto-candidates is on. Turn it off to write your own annotations.",
    );
  }
  const annotating = !state.annotating;
  return {
    ...state,
    annotating,
    status: annotating ? "Annotations on." : "Annotations off.",
  };
}

export function toggleAutoCandidates(state: BoardState): BoardState {
  if (state.autoCandidates) {
    const restored = state.manualAnnotations;
    const cells = state.cells.map((cell, index) => ({
      ...cell,
      annotations: restored?.[index] ?? [],
    }));
    return {
      ...state,
      cells,
      autoCandidates: false,
      manualAnnotations: null,
      status: "Auto-candidates off. Your annotations are back.",
    };
  }

  const manual = state.cells.map((cell) => cell.annotations);
  const withAuto = { ...state, cells: state.cells, autoCandidates: true };
  const derived = derivedAnnotations(withAuto);
  return {
    ...withAuto,
    cells: state.cells.map((cell, index) => ({
      ...cell,
      annotations: derived[index] ?? [],
    })),
    annotating: false,
    manualAnnotations: manual,
    status: "Auto-candidates on.",
  };
}

/** Keeps auto-candidates true to the grid after an entry changes. */
function refreshAutoCandidates(state: BoardState): BoardState {
  if (!state.autoCandidates) return state;
  const derived = derivedAnnotations(state);
  return {
    ...state,
    cells: state.cells.map((cell, index) => ({
      ...cell,
      annotations: derived[index] ?? [],
    })),
  };
}

function placeEntry(state: BoardState, index: number, digit: Digit): BoardState {
  const cell = state.cells[index];
  if (!cell) return state;
  if (cell.entry === digit) return withStatus(state, `${cellName(index)} already holds ${digit}.`);

  const next = commit(
    state,
    index,
    { ...cell, entry: digit, annotations: [] },
    `Placed ${digit} in ${cellName(index)}.`,
  );
  const refreshed = refreshAutoCandidates(next);
  const conflicts = conflictingCells(refreshed);
  if (conflicts.has(index)) {
    return withStatus(
      refreshed,
      `Placed ${digit} in ${cellName(index)}. It conflicts with a peer.`,
    );
  }
  if (isSolved(refreshed)) return withStatus(refreshed, "Puzzle solved.");
  return refreshed;
}

function toggleAnnotation(
  state: BoardState,
  index: number,
  digit: Digit,
): BoardState {
  const cell = state.cells[index];
  if (!cell) return state;
  if (cell.entry !== null) {
    return withStatus(state, `${cellName(index)} holds an entry.`);
  }
  const held = cell.annotations.includes(digit);
  const annotations = held
    ? cell.annotations.filter((value) => value !== digit)
    : [...cell.annotations, digit].sort((a, b) => a - b);
  return commit(
    state,
    index,
    { ...cell, annotations },
    held
      ? `Removed ${digit} from ${cellName(index)}.`
      : `Added ${digit} to ${cellName(index)}.`,
  );
}

/** `invert` is Shift: it flips the input state for this one press. */
export function inputDigit(
  state: BoardState,
  digit: Digit,
  invert = false,
): BoardState {
  if (state.selected === null) {
    return withStatus(state, "Select a cell first.");
  }
  const index = state.selected;
  const cell = state.cells[index];
  if (!cell) return state;
  if (cell.given) return withStatus(state, `${cellName(index)} is a given.`);

  const annotating = invert ? !state.annotating : state.annotating;
  if (annotating && state.autoCandidates) {
    return withStatus(
      state,
      "Auto-candidates is on. Turn it off to write your own annotations.",
    );
  }
  return annotating
    ? toggleAnnotation(state, index, digit)
    : placeEntry(state, index, digit);
}

/** Removes the entry if there is one, otherwise clears every annotation. */
export function erase(state: BoardState): BoardState {
  if (state.selected === null) return withStatus(state, "Select a cell first.");
  const index = state.selected;
  const cell = state.cells[index];
  if (!cell) return state;
  if (cell.given) return withStatus(state, `${cellName(index)} is a given.`);

  if (cell.entry !== null) {
    return refreshAutoCandidates(
      commit(
        state,
        index,
        { ...cell, entry: null },
        `Erased ${cellName(index)}.`,
      ),
    );
  }
  if (cell.annotations.length === 0) {
    return withStatus(state, `${cellName(index)} is already empty.`);
  }
  return commit(
    state,
    index,
    { ...cell, annotations: [] },
    `Cleared the annotations in ${cellName(index)}.`,
  );
}

export function undo(state: BoardState): BoardState {
  if (state.historyIndex === 0) return withStatus(state, "Nothing to undo.");
  const edit = state.history[state.historyIndex - 1];
  if (!edit) return state;
  const cells = [...state.cells];
  cells[edit.index] = edit.before;
  return refreshAutoCandidates({
    ...state,
    cells,
    historyIndex: state.historyIndex - 1,
    selected: edit.index,
    status: `Undid the change to ${cellName(edit.index)}.`,
  });
}

export function redo(state: BoardState): BoardState {
  if (state.historyIndex >= state.history.length) {
    return withStatus(state, "Nothing to redo.");
  }
  const edit = state.history[state.historyIndex];
  if (!edit) return state;
  const cells = [...state.cells];
  cells[edit.index] = edit.after;
  return refreshAutoCandidates({
    ...state,
    cells,
    historyIndex: state.historyIndex + 1,
    selected: edit.index,
    status: `Redid the change to ${cellName(edit.index)}.`,
  });
}

export function isSolved(state: BoardState): boolean {
  return (
    state.cells.every((cell) => cell.entry !== null) &&
    conflictingCells(state).size === 0
  );
}

/** The grid as 81 characters, "." for an empty cell. */
export function entriesString(state: BoardState): string {
  return state.cells.map((cell) => cell.entry ?? ".").join("");
}

/** Entries the solution contradicts. Givens are never wrong. */
export function wrongCells(
  state: BoardState,
  solution: string,
): ReadonlySet<number> {
  const wrong = new Set<number>();
  state.cells.forEach((cell, index) => {
    if (cell.given || cell.entry === null) return;
    if (String(cell.entry) !== solution[index]) wrong.add(index);
  });
  return wrong;
}

/** Writes the status line without touching the grid or history. Checks and
 *  hints report through here, so they stay out of undo. */
export function report(state: BoardState, status: string): BoardState {
  return withStatus(state, status);
}
