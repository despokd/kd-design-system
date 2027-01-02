import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

for (const id of ["patterns-tile--everything", "patterns-tile--long-text"])
  test(`${id}: has a heading and fits a narrow screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await openStory(page, id);
    await expect(page.getByRole("heading", { level: 3 })).toBeVisible();
    await expectNoSidewaysScroll(page);
  });

test("leaves out empty parts", async ({ page }) => {
  await openStory(page, "patterns-tile--title-only");
  await expect(page.getByRole("heading", { name: "Example A" })).toBeVisible();
  await expect(page.locator(".kd-tile > *")).toHaveCount(1);
});

test("recipe GameTile: the button names its target", async ({ page }) => {
  await openStory(page, "recipes-gametile--default");
  await expect(
    page.getByRole("heading", { level: 2, name: "Quick Sketch" }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Play Quick Sketch" }),
  ).toBeFocused();
});
