import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const text = "This page is from 2019.";

test("is plain text unless it has to be announced", async ({ page }) => {
  await openStory(page, "patterns-alert--default");
  await expect(page.getByText(text)).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("announce: an error interrupts, a notice waits", async ({ page }) => {
  await openStory(page, "patterns-alert--announced-danger");
  await expect(page.getByRole("alert")).toContainText("was not sent");
  await openStory(page, "patterns-alert--announced");
  await expect(page.getByRole("status")).toContainText(text);
});

test("fits a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-alert--danger");
  await expectNoSidewaysScroll(page);
});
