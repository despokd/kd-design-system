import { expect, test } from "@playwright/test";
import { openStory } from "./story.js";

const id = (story: string) => `primitives-link--${story}`;

test("a link that opens a new tab says so", async ({ page }) => {
  await openStory(page, id("new-tab"));
  const link = page.getByRole("link", {
    name: "Source code (opens in a new tab)",
    exact: true,
  });
  await expect(link).toHaveAttribute("target", "_blank");
});

test("any other link is named by its text alone", async ({ page }) => {
  await openStory(page, id("default"));
  const link = page.getByRole("link", { name: "All projects", exact: true });
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-width", "3px");
});

test("a standalone link is at least 44px high", async ({ page }) => {
  await openStory(page, id("standalone"));
  const box = await page.getByRole("link").boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
});

test("the link to the page the visitor is on says so", async ({ page }) => {
  await openStory(page, id("current"));
  await expect(page.getByRole("link")).toHaveAttribute("aria-current", "page");
  await openStory(page, id("default"));
  await expect(page.getByRole("link")).not.toHaveAttribute("aria-current");
});
