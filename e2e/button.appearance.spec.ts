import { expect, test } from "@playwright/test";
import { openStory } from "./story.js";

const stories = [
  "primary",
  "secondary",
  "quiet",
  "danger",
  "large",
  "disabled",
  "with-leading",
  "as-link",
  "long-text",
];

for (const story of stories)
  test(`${story} looks the same`, async ({ page }) => {
    await openStory(page, `primitives-button--${story}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".kd-button")).toHaveScreenshot(
      `button-${story}.png`,
    );
  });

test("primary in light", async ({ page }) => {
  await openStory(page, "primitives-button--primary", "light");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".kd-button")).toHaveScreenshot(
    "button-primary-light.png",
  );
});

test("primary with focus", async ({ page }) => {
  await openStory(page, "primitives-button--primary");
  await page.evaluate(() => document.fonts.ready);
  await page.keyboard.press("Tab");
  await expect(page.locator("#storybook-root")).toHaveScreenshot(
    "button-primary-focus.png",
  );
});
