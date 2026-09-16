import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serveOnlyFirstPuzzle } from "./pool";

test("the free play page has no automatically detectable accessibility violations", async ({
  page,
}) => {
  await serveOnlyFirstPuzzle(page);
  await page.goto("/play/easy");
  await page.locator('[role="grid"]').waitFor();

  const results = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
      "best-practice",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});
