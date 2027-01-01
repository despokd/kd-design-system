import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("is one tab stop, arrow keys and clicks choose", async ({ page }) => {
  await openStory(page, "patterns-segmentedcontrol--default");
  await expect(page.getByRole("group", { name: "View" })).toBeVisible();
  const option = (name: string) => page.getByRole("radio", { name });
  await expect(option("List")).toBeChecked();

  await page.keyboard.press("Tab");
  await expect(option("List")).toBeFocused();
  await expect(option("List")).toHaveCSS("outline-width", "3px");
  await page.keyboard.press("ArrowRight");
  await expect(option("Grid")).toBeFocused();
  await expect(option("Grid")).toBeChecked();

  await option("Map").click();
  await expect(option("Map")).toBeChecked();
  await expect(option("Grid")).not.toBeChecked();
});

test("minimal: names, languages and size stay", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-segmentedcontrol--minimal");
  await expect(page.getByRole("group", { name: "Language" })).toBeVisible();
  await expect(page.getByRole("radio", { name: "DE Deutsch" })).toBeVisible();
  const label = page.getByTitle("Deutsch");
  await expect(label).toHaveAttribute("lang", "de");
  const box = await label.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);
  await expectNoSidewaysScroll(page);
});

test("lead: the sign is hidden from screen readers", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "primitives-lead--long-text");
  await expect(page.locator(".kd-lead__leading")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expectNoSidewaysScroll(page);
});
