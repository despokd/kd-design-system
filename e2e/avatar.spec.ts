import { expect, test } from "@playwright/test";
import { openStory } from "./story.js";

const id = (story: string) => `primitives-avatar--${story}`;

for (const story of ["image", "initials"])
  test(`${story}: is one image named by alt`, async ({ page }) => {
    await openStory(page, id(story));
    await expect(page.getByRole("img")).toHaveCount(1);
    await expect(page.getByRole("img", { name: "Alex Example" })).toBeVisible();
  });

test("is silent next to a name", async ({ page }) => {
  await openStory(page, id("beside-name"));
  await expect(page.getByText("AE")).toBeVisible();
  await expect(page.getByRole("img")).toHaveCount(0);
});
