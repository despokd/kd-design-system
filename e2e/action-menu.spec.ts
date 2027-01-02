import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("opens, and an action closes it", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-actionmenu--default");
  const toggle = page.locator("summary");
  const add = page.getByRole("button", { name: "Add entry" });
  await expect(toggle).toHaveAccessibleName("Manage entries");
  await expect(add).toBeHidden();

  await toggle.click();
  await expect(add).toBeInViewport({ ratio: 1 });
  await expectNoSidewaysScroll(page);
  await add.click();
  await expect(add).toBeHidden();
  await expect(toggle).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(add).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(add).toBeHidden();
  await expect(toggle).toBeFocused();
});
