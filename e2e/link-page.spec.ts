// What only shows once the components stand together on a page.
import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = (story: string) => `recipes-linkpage--${story}`;

test("the skip link comes first and leads to the content", async ({ page }) => {
  await openStory(page, id("start"));
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toHaveCSS("clip-path", "inset(50%)");
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await expect(skip).toHaveCSS("clip-path", "none");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Portfolio/ })).toBeFocused();
});

test("has landmarks, one main heading and real lists", async ({ page }) => {
  await openStory(page, id("start"));
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Example" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Alex Example",
  );
  await expect(
    page.getByRole("main").getByRole("list").getByRole("listitem"),
  ).toHaveCount(5);
  await expect(page.getByRole("contentinfo").getByRole("listitem")).toHaveCount(
    3,
  );
});

test("a full-width button fills the row, with the label in the middle", async ({
  page,
}) => {
  await openStory(page, "primitives-button--full-width");
  const offset = await page
    .getByRole("button", { name: /Open project/ })
    .evaluate((link) => {
      const range = document.createRange();
      range.selectNodeContents(link);
      range.setStartAfter(link.querySelector(".kd-button__leading")!);
      const text = range.getBoundingClientRect();
      const box = link.getBoundingClientRect();
      return {
        label: text.x + text.width / 2 - (box.x + box.width / 2),
        // Storybook leaves 16px at both sides
        width: document.documentElement.clientWidth - 32 - box.width,
      };
    });
  expect(Math.abs(offset.label)).toBeLessThan(1);
  expect(offset.width).toBe(0);
});

for (const story of ["start", "text"])
  test(`${story}: nothing scrolls sideways at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await openStory(page, id(story));
    await expectNoSidewaysScroll(page);
  });

test("a title longer than the screen breaks at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "primitives-title--long-text");
  await expectNoSidewaysScroll(page);
});
