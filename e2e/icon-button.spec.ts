import { expect, test } from "@playwright/test";
import { openStory } from "./story.js";

const id = (story: string) => `primitives-iconbutton--${story}`;

test("has a name, a tooltip and room to hit", async ({ page }) => {
  await openStory(page, id("quiet"));
  const button = page.getByRole("button", { name: "Delete entry 3" });
  await expect(button).toHaveAttribute("title", "Delete entry 3");
  const box = (await button.boundingBox())!;
  expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("outline-width", "3px");
});

test("can be a link", async ({ page }) => {
  await openStory(page, id("as-link"));
  await expect(
    page.getByRole("link", { name: "Write an email" }),
  ).toHaveAttribute("href", "mailto:mail@example.com");
});
