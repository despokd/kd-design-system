import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("finds while typing, arrow keys and Enter choose", async ({ page }) => {
  await openStory(page, "patterns-searchresults--default");
  const field = page.getByRole("combobox", { name: "Search entries" });
  const option = (name: RegExp) => page.getByRole("option", { name });
  await page.keyboard.press("Tab");
  await expect(field).toBeFocused();
  await expect(field).toHaveCSS("outline-width", "3px");
  await expect(field).toHaveAttribute("aria-expanded", "false");

  await page.keyboard.type("WORD");
  await expect(field).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("option")).toHaveCount(2);
  await expect(page.getByRole("status")).toHaveText("Results: 2");
  await expect(option(/Word Chain/)).toHaveAttribute("aria-selected", "true");

  await page.keyboard.press("ArrowDown");
  const second = option(/Hidden Words/);
  await expect(second).toHaveAttribute("aria-selected", "true");
  await expect(field).toHaveAttribute(
    "aria-activedescendant",
    (await second.getAttribute("id"))!,
  );
  await page.keyboard.press("Enter");
  await expect(field).toHaveValue("Hidden Words");
  await expect(field).toBeFocused();
  await expect(page.getByRole("option")).toHaveCount(0);
});

test("a click chooses, a description is searched too", async ({ page }) => {
  await openStory(page, "patterns-searchresults--default");
  const field = page.getByRole("combobox");
  await field.fill("guess");
  await page.getByRole("option", { name: /Quick Sketch/ }).click();
  await expect(field).toHaveValue("Quick Sketch");
  await expect(field).toHaveAttribute("aria-expanded", "false");
});

test("Escape closes the list, then empties the field; Tab closes it", async ({
  page,
}) => {
  await openStory(page, "patterns-searchresults--default");
  const field = page.getByRole("combobox");
  await field.pressSequentially("word");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("option")).toHaveCount(0);
  await expect(field).toHaveValue("word");
  await page.keyboard.press("Escape");
  await expect(field).toHaveValue("");

  await field.pressSequentially("word");
  await expect(page.getByRole("option")).toHaveCount(2);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("option")).toHaveCount(0);
});

test("says when nothing matches, fits a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-searchresults--default");
  await page.getByRole("combobox").fill("<b>xyz");
  await expect(page.getByText("No results for “<b>xyz”")).toBeVisible();
  await expectNoSidewaysScroll(page);
});
