import { expect, test, type Page } from "@playwright/test";
import {
  PUZZLE,
  STORAGE_KEY,
  moveTo,
  serveOnlyFirstPuzzle,
} from "./pool";

const EMPTY = PUZZLE.givens.indexOf(".");
const WRONG = PUZZLE.solution[EMPTY] === "1" ? "2" : "1";

async function openEasy(page: Page) {
  await serveOnlyFirstPuzzle(page);
  await page.goto("/play/easy");
  await page.locator('[role="grid"]').waitFor();
  await page.keyboard.press("Tab");
}

async function solveTheBoard(page: Page) {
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
}

test("a player solves a free play puzzle and starts the next one", async ({
  page,
}) => {
  await openEasy(page);

  const timer = page.locator(".panel-timer");
  await expect(timer).toHaveText(/0:0[1-9]/);

  await solveTheBoard(page);

  const stopped = await timer.textContent();
  await page.waitForTimeout(1500);
  await expect(timer).toHaveText(stopped ?? "");

  const stats = page.getByRole("region", { name: "Solved" });
  await expect(stats).toBeVisible();
  await expect(stats).toContainText("Easy");
  await expect(stats).toContainText("Hints used");
  await expect(stats.getByText(/^\d+:\d\d$/)).toBeVisible();

  await stats.getByRole("button", { name: "Next puzzle" }).click();

  await expect(page.getByRole("region", { name: "Solved" })).toHaveCount(0);
  await expect(
    page.locator('[role="gridcell"]', { hasText: /^$/ }).first(),
  ).toBeVisible();
});

test("the solve is recorded so the same puzzle is not served again", async ({
  page,
}) => {
  await openEasy(page);

  await solveTheBoard(page);
  await expect(page.getByRole("region", { name: "Solved" })).toBeVisible();

  const solved = await page.evaluate((key) => {
    const raw = localStorage.getItem(key);
    return Object.keys(JSON.parse(raw ?? "{}").freePlay?.easy ?? {});
  }, STORAGE_KEY);

  expect(solved).toContain(PUZZLE.id);
});

test("check board reports on the player's ask alone", async ({ page }) => {
  await openEasy(page);
  await moveTo(page, EMPTY);
  await page.keyboard.press(WRONG);

  const status = page.getByRole("status");
  await expect(status).not.toContainText("wrong");

  await page.getByRole("button", { name: "Check board" }).click();

  await expect(status).toHaveText("1 digit is wrong.");
});

test("mistake feedback is off by default", async ({ page }) => {
  await openEasy(page);
  await moveTo(page, EMPTY);
  await page.keyboard.press(WRONG);

  await expect(
    page.locator('[role="gridcell"][tabindex="0"]'),
  ).not.toHaveAttribute("aria-label", /wrong/);
});

test("a difficulty with no pool yet says so", async ({ page }) => {
  await page.goto("/play/medium");

  await expect(page.getByText(/No Medium puzzles yet/)).toBeVisible();
});

test("a difficulty with no pool is not remembered as the last played", async ({
  page,
}) => {
  await page.goto("/play/medium");
  await expect(page.getByText(/No Medium puzzles yet/)).toBeVisible();

  await page.goto("/play");

  await expect(page).toHaveURL(/\/play\/easy/);
});

test("/play opens easy on a first visit", async ({ page }) => {
  await page.goto("/play");

  await expect(page).toHaveURL(/\/play\/easy/);
});

test("/play opens the last played difficulty", async ({ page }) => {
  await page.addInitScript(
    ([key]) => {
      localStorage.setItem(
        key as string,
        JSON.stringify({
          version: 1,
          lastDifficulty: "hard",
          freePlay: {},
          settings: {},
        }),
      );
    },
    [STORAGE_KEY] as const,
  );

  await page.goto("/play");

  await expect(page).toHaveURL(/\/play\/hard/);
});
