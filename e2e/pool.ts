import type { Page } from "@playwright/test";
import { POOL } from "../src/data/pools/free-play-easy";

const first = POOL[0];
if (!first) throw new Error("The Easy pool is empty.");

/** The pool record every free-play journey runs on. */
export const PUZZLE = first;

export const STORAGE_KEY = "sudoku-progress";

/**
 * Marks every Easy puzzle but the first as solved, so selection has exactly one
 * unseen record left and the test knows which grid it will meet. The script
 * runs on every navigation, so it writes only when nothing is stored: a reload
 * must not wipe the progress the journey just made.
 */
export async function serveOnlyFirstPuzzle(
  page: Page,
  settings: Record<string, boolean> = {},
) {
  const solved = POOL.slice(1).map((record) => record.id);
  await page.addInitScript(
    ([key, ids, stored]) => {
      if (localStorage.getItem(key as string) !== null) return;
      const entries = (ids as string[]).map((id) => [id, { seconds: 0, hints: 0 }]);
      localStorage.setItem(
        key as string,
        JSON.stringify({
          version: 1,
          lastDifficulty: "easy",
          freePlay: { easy: Object.fromEntries(entries) },
          settings: stored,
        }),
      );
    },
    [STORAGE_KEY, solved, settings] as const,
  );
}

/**
 * Tabs until the board has focus. The settings gear sits ahead of the grid in
 * the header, so the count is not fixed and a later header control must not
 * break every journey.
 */
export async function focusGrid(page: Page) {
  for (let step = 0; step < 6; step += 1) {
    if ((await page.locator('[role="gridcell"]:focus').count()) > 0) return;
    await page.keyboard.press("Tab");
  }
  throw new Error("Tab never reached the board.");
}

export function cellName(index: number): string {
  return `Row ${Math.floor(index / 9) + 1}, column ${(index % 9) + 1}`;
}

export function peerIndexes(index: number): number[] {
  const row = Math.floor(index / 9);
  const col = index % 9;
  const peers = new Set<number>();
  for (let step = 0; step < 9; step += 1) {
    peers.add(row * 9 + step);
    peers.add(step * 9 + col);
  }
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r += 1) {
    for (let c = boxCol; c < boxCol + 3; c += 1) peers.add(r * 9 + c);
  }
  peers.delete(index);
  return [...peers];
}

/** Walks the selection from row 1, column 1 to the given cell. */
export async function moveTo(page: Page, index: number) {
  for (let step = 0; step < Math.floor(index / 9); step += 1) {
    await page.keyboard.press("ArrowDown");
  }
  for (let step = 0; step < index % 9; step += 1) {
    await page.keyboard.press("ArrowRight");
  }
}
