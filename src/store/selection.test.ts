import { describe, expect, it } from "vitest";
import type { PuzzleRecord } from "@/data/puzzle";
import { pickPuzzle } from "./selection";

function record(id: string): PuzzleRecord {
  return {
    id,
    givens: ".".repeat(81),
    solution: "1".repeat(81),
    difficulty: "easy",
    hardestTechnique: "naked-single",
  };
}

const pool = [record("a"), record("b"), record("c")];

/** Always picks the last of whatever it is offered. */
const last = () => 0.999;

describe("picking a free-play puzzle", () => {
  it("never serves a puzzle the player already solved", () => {
    for (let index = 0; index < pool.length; index += 1) {
      const pick = pickPuzzle(pool, new Set(["a", "b"]), {
        random: () => index / pool.length,
      });

      expect(pick?.record.id).toBe("c");
      expect(pick?.recycled).toBe(false);
    }
  });

  it("picks from the whole pool when nothing is solved", () => {
    expect(pickPuzzle(pool, new Set(), { random: () => 0 })?.record.id).toBe("a");
    expect(pickPuzzle(pool, new Set(), { random: last })?.record.id).toBe("c");
  });

  it("recycles rather than stopping once every puzzle is solved", () => {
    const pick = pickPuzzle(pool, new Set(["a", "b", "c"]), { random: () => 0 });

    expect(pick?.record.id).toBe("a");
    expect(pick?.recycled).toBe(true);
  });

  it("avoids repeating the puzzle just finished when the pool recycles", () => {
    const pick = pickPuzzle(pool, new Set(["a", "b", "c"]), {
      random: () => 0,
      avoid: "a",
    });

    expect(pick?.record.id).toBe("b");
    expect(pick?.recycled).toBe(true);
  });

  it("serves the one-puzzle pool again rather than nothing", () => {
    const pick = pickPuzzle([record("a")], new Set(["a"]), { avoid: "a" });

    expect(pick?.record.id).toBe("a");
  });

  it("reports nothing for an empty pool", () => {
    expect(pickPuzzle([], new Set())).toBeNull();
  });
});
