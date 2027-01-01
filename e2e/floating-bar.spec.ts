import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = "patterns-floatingbar--default";

test("stays at the bottom while the page scrolls", async ({ page }) => {
  await openStory(page, id);
  await page.evaluate(() => (document.body.style.minHeight = "300vh"));
  const link = page.getByRole("link", { name: "Imprint" });
  const before = await link.boundingBox();
  await page.evaluate(() => scrollTo(0, innerHeight));
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  expect(await link.boundingBox()).toEqual(before);
  const height = page.viewportSize()!.height;
  expect(before!.y + before!.height).toBeGreaterThan(height - 40);
  expect(before!.y + before!.height).toBeLessThan(height);
});

test("fits a 320px screen and keeps every target 44px high", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, id);
  await expectNoSidewaysScroll(page);
  for (const target of [
    ...(await page.getByRole("link").all()),
    page.getByRole("combobox"),
  ]) {
    const box = (await target.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(320);
  }
});

test("leaves the window to the content on a very low screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 256 });
  await openStory(page, id);
  await expect(page.locator(".kd-floating-bar")).toHaveCSS(
    "position",
    "static",
  );
});
