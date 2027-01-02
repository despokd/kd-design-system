import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("leads back, and marks the page the visitor is on", async ({ page }) => {
  await openStory(page, "patterns-breadcrumb--default");
  const way = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(way.getByRole("listitem")).toHaveText([
    "Home",
    "Articles",
    "Center a box",
  ]);
  await expect(way.getByRole("link")).toHaveCount(2);
  await expect(way.locator("[aria-current=page]")).toHaveText("Center a box");
  await page.keyboard.press("Tab");
  const home = way.getByRole("link", { name: "Home" });
  await expect(home).toBeFocused();
  expect((await home.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("a long title wraps on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-breadcrumb--long-text");
  await expect(page.getByRole("navigation")).toBeVisible();
  await expectNoSidewaysScroll(page);
});
