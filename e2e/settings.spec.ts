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
const WRONG = PUZZLE.solution[EMPTY] === "1" ? "2" : "1";

/** A digit a peer already holds, so it is both a conflict when placed and a
 *  digit auto-candidates will never derive. */
const BLOCKED = peerIndexes(EMPTY)
  .map((index) => PUZZLE.givens[index])
  .find((digit) => digit !== undefined && digit !== ".") as string;

/** Two cells holding the same given, picked so the same-digit wash has
 *  something to mark. */
const MATCHING = (() => {
  const seen = new Map<string, number>();
  for (let index = 0; index < 81; index += 1) {
    const digit = PUZZLE.givens[index];
    if (digit === undefined || digit === ".") continue;
    const first = seen.get(digit);
    if (first !== undefined) return [first, index];
    seen.set(digit, index);
  }
  throw new Error("The puzzle has no repeated given.");
})();

const cells = (page: Page) => page.locator('[role="gridcell"]');

async function openEasy(page: Page, settings: Record<string, boolean> = {}) {
  await serveOnlyFirstPuzzle(page, settings);
  await page.goto("/play/easy");
  await page.locator('[role="grid"]').waitFor();
}

async function openSettings(page: Page) {
  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible();
}

test("the shortcut sheet opens on ? and closes back onto its opener", async ({
  page,
}) => {
  await openEasy(page);

  await page.keyboard.press("Shift+Slash");
  const sheet = page.getByRole("dialog", { name: "Keyboard shortcuts" });
  await expect(sheet).toBeVisible();
  await expect(sheet).toContainText("Ctrl + Z");

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();

  await openSettings(page);
  const link = page.getByRole("button", { name: "Keyboard shortcuts" });
  await link.click();
  await expect(sheet).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(link).toBeFocused();
});

test("no game key fires while a dialog is open", async ({ page }) => {
  await openEasy(page);
  await focusGrid(page);
  await moveTo(page, EMPTY);
  const cell = cells(page).nth(EMPTY);

  await openSettings(page);
  await page.keyboard.press("5");

  await expect(cell).toHaveAttribute("aria-label", /empty$/);
});

test("hiding the timer sticks across a reload", async ({ page }) => {
  await openEasy(page);
  await expect(page.locator(".panel-timer")).toBeVisible();

  await openSettings(page);
  await page.getByRole("checkbox", { name: /Timer/ }).uncheck();
  await page.keyboard.press("Escape");
  await expect(page.locator(".panel-timer")).toHaveCount(0);

  await page.reload();
  await page.locator('[role="grid"]').waitFor();
  await expect(page.locator(".panel-timer")).toHaveCount(0);
});

test("the peer wash is off until the player turns it on", async ({ page }) => {
  await openEasy(page);
  const peer = cells(page).nth(1);

  await cells(page).nth(0).click();
  await expect(peer).not.toHaveClass(/board-cell-peer/);

  await openSettings(page);
  await page.getByRole("checkbox", { name: /Peer wash/ }).check();
  await page.keyboard.press("Escape");

  await cells(page).nth(0).click();
  await expect(peer).toHaveClass(/board-cell-peer/);
});

test("conflict marking off leaves the digit unreddened and still named", async ({
  page,
}) => {
  await openEasy(page, { conflictMarking: false });
  await focusGrid(page);
  await moveTo(page, EMPTY);

  await page.keyboard.press(BLOCKED);

  const name = cellName(EMPTY).replace("Row ", "R").replace(", column ", "C");
  await expect(page.getByRole("status")).toHaveText(
    `Placed ${BLOCKED} in ${name}. It conflicts with a peer.`,
  );
  await expect(cells(page).nth(EMPTY)).not.toHaveClass(/board-cell-conflict/);
});

test("mistake feedback on flags a wrong digit as it is placed", async ({
  page,
}) => {
  await openEasy(page, { mistakeFeedback: true });
  await focusGrid(page);
  await moveTo(page, EMPTY);

  await page.keyboard.press(WRONG);

  await expect(cells(page).nth(EMPTY)).toHaveClass(/board-cell-mistake/);
  await expect(cells(page).nth(EMPTY)).toHaveAttribute("aria-label", /wrong/);
});

test("the same-digit wash goes quiet when it is turned off", async ({ page }) => {
  await openEasy(page, { sameDigitWash: false });
  const [first, second] = MATCHING as [number, number];

  await cells(page).nth(first).click();

  await expect(cells(page).nth(second)).not.toHaveClass(/board-cell-same/);
});

test("colorblind mode marks the same-digit wash and leaves the peer wash alone", async ({
  page,
}) => {
  await openEasy(page, { colorblind: true, peerWash: true });
  const [first, second] = MATCHING as [number, number];

  await cells(page).nth(first).click();

  await expect(cells(page).nth(second)).toHaveClass(/board-cell-same/);
  await expect(cells(page).nth(second)).toHaveClass(/board-cell-marked/);

  const peer = cells(page).nth(first + 1);
  await expect(peer).toHaveClass(/board-cell-peer/);
  expect(
    await peer.evaluate((node) => getComputedStyle(node).outlineStyle),
  ).toBe("none");
});

test("auto-candidates comes from settings and hands the annotations back", async ({
  page,
}) => {
  await openEasy(page);
  await focusGrid(page);
  await moveTo(page, EMPTY);
  const cell = cells(page).nth(EMPTY);

  // Shift+digit from the entry state writes one annotation. The digit a peer
  // holds is one auto-candidates can never derive, so the swap is visible.
  await page.evaluate((digit) => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: digit,
        code: `Digit${digit}`,
        shiftKey: true,
        bubbles: true,
      }),
    );
  }, BLOCKED);
  await expect(cell).toHaveAttribute(
    "aria-label",
    new RegExp(`annotations ${BLOCKED}$`),
  );

  await openSettings(page);
  await page.getByRole("checkbox", { name: /Auto-candidates/ }).check();
  await page.keyboard.press("Escape");
  await expect(cell).not.toHaveAttribute(
    "aria-label",
    new RegExp(`annotations ${BLOCKED}$`),
  );

  await openSettings(page);
  await page.getByRole("checkbox", { name: /Auto-candidates/ }).uncheck();
  await page.keyboard.press("Escape");

  await expect(cell).toHaveAttribute(
    "aria-label",
    new RegExp(`annotations ${BLOCKED}$`),
  );
});
