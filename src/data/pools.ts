import type { Difficulty } from "@/engine";
import type { PuzzleRecord } from "./puzzle";

/**
 * One dynamic import per pool. Nothing static reaches a pool module, so a
 * lesson reader never downloads puzzles.
 */
export async function loadFreePlayPool(
  difficulty: Difficulty,
): Promise<readonly PuzzleRecord[]> {
  switch (difficulty) {
    case "easy":
      return (await import("./pools/free-play-easy")).POOL;
    default:
      throw new Error(`No free-play pool for "${difficulty}" yet.`);
  }
}
