import { expect, test, type Page } from "@playwright/test";
import {
  PUZZLE,
  cellName,
  focusGrid,
  moveTo,
  peerIndexes,
  serveOnlyFirstPuzzle,
} from "./pool";

const EMPTY = PUZZLE.givens.indexOf(".");

/** A digit a peer already holds, so placing it is always a conflict. */
const CONFLICTING = peerIndexes(EMPTY)
  .map((index) => PUZZLE.givens[index])
  .find((digit) => digit !== undefined && digit !== ".") as string;

async function openFocusedBoard(page: Page) {
  await serveOnlyFirstPuzzle(page);
  await page.goto("/play/easy");
  await page.locator('[role="grid"]').waitFor();
  await focusGrid(page);
  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toBeFocused();
}

test("a player solves the puzzle with the keyboard alone", async ({ page }) => {
  await openFocusedBoard(page);

  for (let row = 0; row < 9; row += 1) {
    await page.keyboard.press("Home");
    for (let col = 0; col < 9; col += 1) {
      const index = row * 9 + col;
      if (PUZZLE.givens[index] === ".") {
        await page.keyboard.press(PUZZLE.solution[index] as string);
      }
      if (col < 8) await page.keyboard.press("ArrowRight");
    }
    if (row < 8) await page.keyboard.press("ArrowDown");
  }

  await expect(page.getByRole("status")).toHaveText("Puzzle solved.");
});

test("the roving tabindex follows the arrow keys", async ({ page }) => {
  await openFocusedBoard(page);

  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toHaveAttribute(
    "aria-label",
    /^Row 1, column 1,/,
  );

  await page.keyboard.press("ArrowRight");
  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toHaveAttribute(
    "aria-label",
    /^Row 1, column 2,/,
  );
  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toHaveAttribute(
    "aria-label",
    /^Row 2, column 2,/,
  );
});

test("the arrow keys stop at an edge instead of wrapping", async ({ page }) => {
  await openFocusedBoard(page);

  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowUp");

  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toHaveAttribute(
    "aria-label",
    /^Row 1, column 1,/,
  );
});

test("Ctrl with Home and End jumps to the corners of the grid", async ({
  page,
}) => {
  await openFocusedBoard(page);

  await page.keyboard.press("Control+End");
  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toHaveAttribute(
    "aria-label",
    /^Row 9, column 9,/,
  );

  await page.keyboard.press("Control+Home");
  await expect(page.locator('[role="gridcell"][tabindex="0"]')).toHaveAttribute(
    "aria-label",
    /^Row 1, column 1,/,
  );
});

test("the live region announces a placement and a conflict", async ({ page }) => {
  await openFocusedBoard(page);
  const status = page.getByRole("status");
  await expect(status).toHaveAttribute("aria-live", "polite");
  const name = cellName(EMPTY).replace("Row ", "R").replace(", column ", "C");

  await moveTo(page, EMPTY);
  await page.keyboard.press(PUZZLE.solution[EMPTY] as string);
  await expect(status).toHaveText(
    `Placed ${PUZZLE.solution[EMPTY]} in ${name}.`,
  );

  await page.keyboard.press(CONFLICTING);
  await expect(status).toHaveText(
    `Placed ${CONFLICTING} in ${name}. It conflicts with a peer.`,
  );
});

/** Playwright's `press("Shift+4")` reports key "4", which a real US keyboard
 *  never does. The event is dispatched by hand so the shifted character the
 *  browser actually sends is what gets tested. */
test("Shift and a digit writes one annotation", async ({ page }) => {
  await openFocusedBoard(page);
  await moveTo(page, EMPTY);
  const name = cellName(EMPTY).replace("Row ", "R").replace(", column ", "C");

  await page.evaluate(() => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "$",
        code: "Digit4",
        shiftKey: true,
        bubbles: true,
      }),
    );
  });

  await expect(page.getByRole("status")).toHaveText(`Added 4 to ${name}.`);
  await expect(
    page.locator('[role="gridcell"][tabindex="0"]'),
  ).toHaveAttribute("aria-label", /annotations 4/);
});

test("Tab leaves the board instead of being captured by it", async ({ page }) => {
  await openFocusedBoard(page);

  await page.keyboard.press("Tab");

  await expect(page.locator('[role="gridcell"]:focus')).toHaveCount(0);
  await expect(page.locator("button:focus")).toHaveCount(1);
});

test("every panel control is at least 44 by 44 CSS pixels", async ({ page }) => {
  await serveOnlyFirstPuzzle(page);
  await page.goto("/play/easy");
  const controls = page.locator(".panel button");
  await expect(controls.first()).toBeVisible();
  const count = await controls.count();

  for (let index = 0; index < count; index += 1) {
    const box = await controls.nth(index).boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the board does not animate", async ({ page }) => {
    await serveOnlyFirstPuzzle(page);
    await page.goto("/play/easy");
    const duration = await page
      .locator('[role="gridcell"]')
      .first()
      .evaluate((node) => getComputedStyle(node).transitionDuration);

    expect(Number.parseFloat(duration)).toBeLessThan(0.001);
  });
});
