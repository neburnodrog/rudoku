import { expect, test, type Page } from "@playwright/test";
import { PUZZLE, serveOnlyFirstPuzzle } from "./pool";

const EMPTY = [...PUZZLE.givens].flatMap((char, index) =>
  char === "." ? [index] : [],
);

const ENTRY = EMPTY[0] ?? 0;
const MARKED = EMPTY[1] ?? 1;
const DIGIT = PUZZLE.solution[ENTRY] ?? "1";

const cell = (page: Page, index: number) =>
  page.getByRole("gridcell").nth(index);

const timer = (page: Page) => page.locator(".panel-timer");

test("an unfinished puzzle resumes after a reload", async ({ page }) => {
  await serveOnlyFirstPuzzle(page);
  await page.goto("/play/easy");
  await page.locator('[role="grid"]').waitFor();

  await cell(page, ENTRY).click();
  await page.keyboard.press(DIGIT);
  await cell(page, MARKED).click();
  await page.keyboard.press("Shift+5");

  await expect(timer(page)).toHaveText(/0:0[2-9]|0:[1-5]\d/);
  const before = (await timer(page).textContent()) ?? "";

  await page.reload();
  await page.locator('[role="grid"]').waitFor();

  await expect(cell(page, ENTRY)).toHaveAttribute(
    "aria-label",
    new RegExp(`, ${DIGIT}, entry$`),
  );
  await expect(cell(page, MARKED)).toHaveAttribute(
    "aria-label",
    /annotations 5$/,
  );
  expect(seconds(await timer(page).textContent())).toBeGreaterThanOrEqual(
    seconds(before),
  );
});

test("the landing page resumes the unfinished free play puzzle", async ({
  page,
}) => {
  await serveOnlyFirstPuzzle(page);
  await page.goto("/play/easy");
  await page.locator('[role="grid"]').waitFor();

  await cell(page, ENTRY).click();
  await page.keyboard.press(DIGIT);
  await expect(timer(page)).toHaveText(/0:0[2-9]|0:[1-5]\d/);

  await page.goto("/");

  const resume = page.getByRole("link", { name: "Resume Easy free play" });
  await expect(resume).toBeVisible();
  await expect(page.getByText("Last played: Easy")).toBeVisible();

  await resume.click();

  await expect(page).toHaveURL(/\/play\/easy/);
  await expect(cell(page, ENTRY)).toHaveAttribute(
    "aria-label",
    new RegExp(`, ${DIGIT}, entry$`),
  );
});

function seconds(label: string | null): number {
  const [minutes, rest] = (label ?? "0:00").split(":");
  return Number(minutes) * 60 + Number(rest);
}
