import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("shows the loading state and the note until the page is there", async ({
  page,
}) => {
  let answer = () => {};
  const asked = new Promise<void>((resolve) => (answer = resolve));
  await page.route(/\/embed.*\.html/, async (route) => {
    await asked;
    await route.continue();
  });
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/iframe.html?id=patterns-embedframe--default", {
    waitUntil: "commit",
  });
  const note = page.getByText("The privacy policy of example.com applies");
  await expect(note).toBeVisible();
  await expect(page.getByText("Loading", { exact: true })).toBeVisible();
  await expectNoSidewaysScroll(page);

  answer();
  await expect(note).toBeHidden();
  await expect(page.getByRole("status")).toHaveText("Loaded");
  await expect(
    page
      .frameLocator('iframe[title="Example page"]')
      .getByRole("heading", { name: "Embedded page" }),
  ).toBeVisible();
});

test("the buttons are reachable before the page", async ({ page }) => {
  await openStory(page, "patterns-embedframe--default");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Copy link" })).toBeFocused();
});
