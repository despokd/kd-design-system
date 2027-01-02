import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("says what happened and leads on", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-errorpage--default");
  await expect(page.getByText("404", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: "This page does not exist" }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Go to the start page" }),
  ).toBeFocused();
  await expectNoSidewaysScroll(page);
});

test("loads its graphic", async ({ page }) => {
  await openStory(page, "patterns-errorpage--default");
  const mask = await page
    .locator(".kd-error-page__display")
    .evaluate((element) => getComputedStyle(element, "::before").maskImage);
  const address = /url\("(.+)"\)/.exec(mask)![1]!;
  const size = await page.evaluate(async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image.naturalWidth;
  }, address);
  expect(size).toBeGreaterThan(0);
});
