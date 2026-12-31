import { expect, test } from "@playwright/test";
import { expectAccessible, expectNoSidewaysScroll } from "./story.js";

for (const name of ["Svelte", "Vue"])
  test(`${name} buttons react and announce it`, async ({ page }) => {
    await page.goto("/");
    const section = page.getByRole("region", { name });
    await section.getByRole("button", { name: "Copy code" }).click();
    await section.getByRole("button", { name: "Delete entry" }).click();
    await expect(section.getByRole("status")).toHaveText(
      "Pressed: Delete entry (2 in total)",
    );
  });

for (const theme of ["Dark", "Light"])
  test(`${theme} page is accessible`, async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: theme }).click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      theme.toLowerCase(),
    );
    await expectAccessible(page, "body");
  });

test("page fits a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Dark" })).toBeVisible();
  await expectNoSidewaysScroll(page);
});
