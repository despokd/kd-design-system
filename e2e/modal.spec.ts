import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = (story: string) => `patterns-modal--${story}`;

test("opens, keeps the focus inside and gives it back", async ({ page }) => {
  await openStory(page, id("question"));
  const dialog = page.getByRole("dialog", { name: "Delete entry?" });
  const open = page.getByRole("button", { name: "Open dialog" });
  await expect(dialog).toBeHidden();
  const close = page.getByRole("button", { name: "Close" });

  for (const leave of [
    () => page.keyboard.press("Escape"),
    () => close.click(),
    () => page.mouse.click(5, 300),
    () => page.getByRole("button", { name: "Keep entry" }).click(),
  ]) {
    await open.click();
    await expect(dialog).toBeVisible();
    await expect(close).toBeFocused();
    await leave();
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  }
});

test("a press that starts inside does not close it", async ({ page }) => {
  await openStory(page, id("question-open"));
  await page.getByText("The entry cannot be restored.").hover();
  await page.mouse.down();
  await page.mouse.move(5, 300);
  await page.mouse.up();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("long text scrolls inside, the close button stays", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await openStory(page, id("long-text-open"));
  const dialog = page.getByRole("dialog", { name: "Imprint" });
  await expect(dialog).toBeVisible();
  await dialog.evaluate((element) => element.scrollTo(0, 9999));
  expect(await dialog.evaluate((element) => element.scrollTop)).toBeGreaterThan(
    0,
  );
  await expect(page.getByRole("button", { name: "Close" })).toBeInViewport();
  await expectNoSidewaysScroll(page);
});
