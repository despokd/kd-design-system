import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const text = "This page is from 2019.";

test("is plain text unless it has to be announced", async ({ page }) => {
  await openStory(page, "patterns-alert--default");
  await expect(page.getByText(text)).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("announce: an alarm interrupts, the others wait", async ({ page }) => {
  await openStory(page, "patterns-alert--announced-critical");
  await expect(page.getByRole("alert")).toContainText("was not sent");
  await openStory(page, "patterns-alert--announced");
  await expect(page.getByRole("status")).toContainText(text);
});

test("fits a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-alert--critical");
  await expectNoSidewaysScroll(page);
});

test("screen readers get the variant as a word, which can be translated", async ({
  page,
}) => {
  for (const [id, word] of [
    ["default", "Info"],
    ["success", "Success"],
    ["warning", "Warning"],
    ["critical", "Alarm"],
    ["translated", "Warnung"],
  ]) {
    await openStory(page, `patterns-alert--${id}`);
    await expect(page.locator(".kd-alert__label")).toHaveText(word!);
  }
});
