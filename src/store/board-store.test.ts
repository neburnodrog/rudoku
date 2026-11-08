import { beforeEach, describe, expect, it } from "vitest";
import { cellIndex } from "@/engine/board";
import {
  annotationsString,
  conflictingCells,
  entriesString,
  remainingCount,
  savedGrid,
  wrongCells,
} from "./board-state";
import { useBoardStore } from "./board-store";

/** An Easy puzzle: it falls to naked singles alone. */
const PUZZLE =
  "530070000600195000098000060800060003400803001700020006060000280000419005000080079";
const SOLUTION =
  "534678912672195348198342567859761423426853791713924856961537284287419635345286179";

const at = (row: number, col: number) => cellIndex({ row, col });

const store = () => useBoardStore.getState();
const cell = (index: number) => {
  const value = store().cells[index];
  if (!value) throw new Error(`No cell at ${index}.`);
  return value;
};

beforeEach(() => {
  useBoardStore.getState().load(PUZZLE);
});

describe("selection and entry", () => {
  it("places a digit in the selected cell", () => {
    store().select(at(0, 2));
    store().input(4);

    expect(cell(at(0, 2)).entry).toBe(4);
  });

  it("does nothing and says so when no cell is selected", () => {
    store().input(4);

    expect(store().status).toBe("Select a cell first.");
    expect(store().history).toHaveLength(0);
  });

  it("refuses to change a given", () => {
    store().select(at(0, 0));
    store().input(4);

    expect(cell(at(0, 0)).entry).toBe(5);
    expect(store().status).toBe("R1C1 is a given.");
    expect(store().history).toHaveLength(0);
  });

  it("treats a repeat of the digit a cell already holds as a no-op", () => {
    store().select(at(0, 2));
    store().input(4);
    store().input(4);

    expect(store().history).toHaveLength(1);
    expect(store().status).toBe("R1C3 already holds 4.");
  });
});

describe("annotations", () => {
  it("writes an annotation while the annotation state is on", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().input(4);

    expect(cell(at(0, 2)).annotations).toEqual([4]);
    expect(cell(at(0, 2)).entry).toBeNull();
  });

  it("toggles an annotation off on a second press", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().input(4);
    store().input(4);

    expect(cell(at(0, 2)).annotations).toEqual([]);
  });

  it("keeps annotations in ascending order", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().input(7);
    store().input(2);
    store().input(4);

    expect(cell(at(0, 2)).annotations).toEqual([2, 4, 7]);
  });

  it("blocks an annotation on a cell that holds an entry", () => {
    store().select(at(0, 2));
    store().input(4);
    store().toggleAnnotating();
    store().input(7);

    expect(cell(at(0, 2)).annotations).toEqual([]);
    expect(store().status).toBe("R1C3 holds an entry.");
  });

  it("clears the annotations of a cell when an entry lands in it", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().input(4);
    store().toggleAnnotating();
    store().input(1);

    expect(cell(at(0, 2)).entry).toBe(1);
    expect(cell(at(0, 2)).annotations).toEqual([]);
  });
});

describe("shift inversion", () => {
  it("writes one annotation from the entry state", () => {
    store().select(at(0, 2));
    store().input(4, true);

    expect(cell(at(0, 2)).annotations).toEqual([4]);
    expect(store().annotating).toBe(false);
  });

  it("places one entry from the annotation state", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().input(4, true);

    expect(cell(at(0, 2)).entry).toBe(4);
    expect(store().annotating).toBe(true);
  });
});

describe("erase", () => {
  it("removes the entry before it touches annotations", () => {
    store().select(at(0, 2));
    store().input(4, true);
    store().input(7, true);
    store().input(1);
    store().erase();

    expect(cell(at(0, 2)).entry).toBeNull();
    expect(cell(at(0, 2)).annotations).toEqual([]);
  });

  it("clears every annotation when there is no entry", () => {
    store().select(at(0, 2));
    store().input(4, true);
    store().input(7, true);
    store().erase();

    expect(cell(at(0, 2)).annotations).toEqual([]);
  });

  it("refuses to erase a given", () => {
    store().select(at(0, 0));
    store().erase();

    expect(cell(at(0, 0)).entry).toBe(5);
    expect(store().history).toHaveLength(0);
  });
});

describe("history", () => {
  it("undoes and redoes an entry", () => {
    store().select(at(0, 2));
    store().input(4);
    store().undo();
    expect(cell(at(0, 2)).entry).toBeNull();

    store().redo();
    expect(cell(at(0, 2)).entry).toBe(4);
  });

  it("undoes and redoes an annotation", () => {
    store().select(at(0, 2));
    store().input(4, true);
    store().undo();
    expect(cell(at(0, 2)).annotations).toEqual([]);

    store().redo();
    expect(cell(at(0, 2)).annotations).toEqual([4]);
  });

  it("undoes and redoes an erase", () => {
    store().select(at(0, 2));
    store().input(4);
    store().erase();
    store().undo();
    expect(cell(at(0, 2)).entry).toBe(4);

    store().redo();
    expect(cell(at(0, 2)).entry).toBeNull();
  });

  it("discards the forward history when a new edit lands", () => {
    store().select(at(0, 2));
    store().input(4);
    store().input(1);
    store().undo();
    store().input(7);

    expect(store().history).toHaveLength(2);
    store().redo();
    expect(store().status).toBe("Nothing to redo.");
  });

  it("keeps the annotation toggle out of history", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().toggleAnnotating();

    expect(store().history).toHaveLength(0);
  });

  it("keeps the auto-candidates toggle out of history", () => {
    store().toggleAutoCandidates();
    store().toggleAutoCandidates();

    expect(store().history).toHaveLength(0);
  });

  it("keeps selection out of history", () => {
    store().select(at(0, 2));
    store().select(at(4, 4));
    store().move({ rows: 1 });

    expect(store().history).toHaveLength(0);
  });
});

describe("auto-candidates", () => {
  it("fills every empty cell with its candidates", () => {
    store().toggleAutoCandidates();

    expect(cell(at(4, 4)).annotations).toEqual([5]);
    expect(cell(at(0, 0)).annotations).toEqual([]);
  });

  it("gives back the player's own annotations exactly when turned off", () => {
    store().select(at(0, 2));
    store().input(4, true);
    store().input(7, true);
    const mine = [...cell(at(0, 2)).annotations];

    store().toggleAutoCandidates();
    expect(cell(at(0, 2)).annotations).not.toEqual(mine);

    store().toggleAutoCandidates();
    expect(cell(at(0, 2)).annotations).toEqual(mine);
  });

  it("recomputes candidates after an entry lands", () => {
    store().toggleAutoCandidates();
    store().select(at(4, 4));
    store().input(5);

    expect(cell(at(4, 4)).annotations).toEqual([]);
    expect(cell(at(4, 3)).annotations).not.toContain(5);
  });

  it("recomputes candidates after an undo", () => {
    store().toggleAutoCandidates();
    store().select(at(4, 4));
    store().input(5);
    store().undo();

    expect(cell(at(4, 4)).annotations).toEqual([5]);
  });
});

describe("selection movement", () => {
  it("does not wrap at an edge", () => {
    store().select(at(0, 0));
    store().move({ rows: -1 });
    store().move({ cols: -1 });

    expect(store().selected).toBe(at(0, 0));
  });

  it("jumps to the edge", () => {
    store().select(at(4, 4));
    store().move({ cols: 1 }, true);

    expect(store().selected).toBe(at(4, 8));
  });
});

describe("derived board facts", () => {
  it("flags a player entry that repeats a peer, never the given", () => {
    store().select(at(0, 2));
    store().input(5);

    const conflicts = conflictingCells(store());
    expect(conflicts.has(at(0, 2))).toBe(true);
    expect(conflicts.has(at(0, 0))).toBe(false);
  });

  it("counts how many of a digit are left to place", () => {
    expect(remainingCount(store(), 5)).toBe(6);

    store().select(at(0, 2));
    store().input(5);
    expect(remainingCount(store(), 5)).toBe(5);
  });
});

describe("the grid against a solution", () => {
  it("reads the grid back as 81 characters with dots for the empty cells", () => {
    expect(entriesString(store())).toBe(PUZZLE.replace(/0/g, "."));
  });

  it("flags an entry the solution contradicts", () => {
    store().select(at(0, 2));
    store().input(1);

    expect(wrongCells(store(), SOLUTION)).toEqual(new Set([at(0, 2)]));
  });

  it("flags nothing while every entry matches the solution", () => {
    store().select(at(0, 2));
    store().input(4);

    expect(wrongCells(store(), SOLUTION).size).toBe(0);
  });

  it("writes the status line without adding a history step", () => {
    store().report("Every digit you placed is correct.");

    expect(store().status).toBe("Every digit you placed is correct.");
    expect(store().history).toHaveLength(0);
  });
});

describe("snapshot round-trip", () => {
  it("restores entries and annotations onto the same givens", () => {
    store().select(at(0, 2));
    store().input(4);
    store().select(at(0, 3));
    store().toggleAnnotating();
    store().input(6);
    store().input(8);
    const saved = savedGrid(store());

    store().load(PUZZLE, saved);

    expect(cell(at(0, 2)).entry).toBe(4);
    expect(cell(at(0, 3)).annotations).toEqual([6, 8]);
    expect(savedGrid(store())).toEqual(saved);
  });

  it("does not restore the undo stack", () => {
    store().select(at(0, 2));
    store().input(4);

    store().load(PUZZLE, savedGrid(store()));

    expect(store().history).toEqual([]);
    expect(store().historyIndex).toBe(0);
  });

  it("saves the player's own annotations while auto-candidates is on", () => {
    store().select(at(0, 2));
    store().toggleAnnotating();
    store().input(7);
    const manual = annotationsString(store());

    store().toggleAutoCandidates();

    expect(annotationsString(store())).toBe(manual);
  });

  it("starts from the givens when the saved grid is the wrong size", () => {
    const givens = entriesString(store());

    store().load(PUZZLE, { entries: "123", annotations: "" });

    expect(entriesString(store())).toBe(givens);
  });

  it("ignores a saved entry that lands on a given", () => {
    store().load(PUZZLE, { entries: "9".repeat(81), annotations: "" });

    expect(cell(0).entry).toBe(5);
    expect(cell(at(0, 2)).entry).toBe(9);
  });
});
