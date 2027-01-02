import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = (story: string) => `patterns-multiselect--${story}`;

test("names the selected options and changes them", async ({ page }) => {
  await openStory(page, id("default"));
  const group = page.getByRole("group", { name: "Kind" });
  const field = group.locator("summary");
  const option = (name: string) => group.getByRole("checkbox", { name });
  await expect(field).toHaveText("Main, Work");
  await expect(option("Main")).toBeHidden();

  await field.click();
  await expect(option("Main")).toBeChecked();
  await expect(option("Home")).not.toBeChecked();
  await option("Home").click();
  await option("Main").click();
  await expect(field).toHaveText("Home, Work");
  await expect(option("Home")).toBeVisible();

  await option("Home").click();
  await option("Work").click();
  await expect(field).toHaveText("Nothing selected");
});

test("keyboard: opens, selects, and Escape closes", async ({ page }) => {
  await openStory(page, id("empty"));
  const field = page.locator("summary");
  await page.keyboard.press("Tab");
  await expect(field).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await expect(field).toHaveText("Main");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("checkbox", { name: "Main" })).toBeHidden();
  await expect(field).toBeFocused();
});

test("closes when it is left", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, id("default"));
  const main = page.getByRole("checkbox", { name: "Main" });
  await page.locator("summary").click();
  await expect(main).toBeVisible();
  await expectNoSidewaysScroll(page);
  await page.mouse.click(300, 600);
  await expect(main).toBeHidden();
});
