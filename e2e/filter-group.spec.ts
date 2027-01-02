import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("keyboard and mouse choose, names hold the number", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-filtergroup--default");
  await expect(
    page.getByRole("group", { name: "Filter by topic" }),
  ).toBeVisible();
  const option = (name: string) =>
    page.getByRole("radio", { name, exact: true });
  await expect(option("All 24 entries")).toBeChecked();

  await page.keyboard.press("Tab");
  await expect(option("All 24 entries")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(option("CSS 9 entries")).toBeChecked();

  await option("Svelte 7 entries").click();
  await expect(option("Svelte 7 entries")).toBeChecked();
  await expect(option("CSS 9 entries")).not.toBeChecked();
  // The columns scroll inside, not with the page
  await expectNoSidewaysScroll(page);
});
