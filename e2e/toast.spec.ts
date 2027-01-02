import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = (story: string) => `patterns-toast--${story}`;

test("is a status that can be closed", async ({ page }) => {
  await openStory(page, id("default"));
  const message = page.getByRole("status").getByText("Entry 3 saved");
  await expect(message).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(message).toBeHidden();
  await expect(page.getByRole("status")).toBeAttached();
});

test("closes by itself, but not under the pointer", async ({ page }) => {
  await page.clock.install();
  await openStory(page, id("closes-by-itself"));
  const message = page.getByText("Entry 3 saved");
  await message.hover();
  await page.clock.runFor(3000);
  await expect(message).toBeVisible();
  await page.mouse.move(5, 5);
  await page.clock.runFor(3000);
  await expect(message).toBeHidden();
});

test("nothing scrolls sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, id("long-text"));
  await expect(page.getByRole("status")).toBeVisible();
  await expectNoSidewaysScroll(page);
});
