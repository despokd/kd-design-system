import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("is one tab stop, arrow keys and clicks choose", async ({ page }) => {
  await openStory(page, "patterns-switch--default");
  await expect(page.getByRole("group", { name: "View" })).toBeVisible();
  const option = (name: string) => page.getByRole("radio", { name });
  await expect(option("List")).toBeChecked();

  await page.keyboard.press("Tab");
  await expect(option("List")).toBeFocused();
  await expect(option("List")).toHaveCSS("outline-width", "3px");
  await page.keyboard.press("ArrowRight");
  await expect(option("Grid")).toBeFocused();
  await expect(option("Grid")).toBeChecked();

  await option("Map").click();
  await expect(option("Map")).toBeChecked();
  await expect(option("Grid")).not.toBeChecked();
});

test("dropdown: shows the chosen option, mouse and keyboard choose", async ({
  page,
}) => {
  await openStory(page, "patterns-switch--dropdown");
  const view = page.getByRole("combobox", { name: "View", exact: true });
  await expect(view).toHaveValue("list");
  const box = (await view.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);

  await view.selectOption("Map");
  await expect(view).toHaveValue("map");

  await page.keyboard.press("Tab");
  await expect(view).toBeFocused();
  await expect(view).toHaveCSS("outline-width", "3px");
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(view).toHaveValue("grid");
  await expect(view).toBeFocused();
});

for (const [id, role] of [
  ["minimal", "group"],
  ["minimal-dropdown", "combobox"],
] as const)
  test(`${id}: the label stays for screen readers`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await openStory(page, `patterns-switch--${id}`);
    await expect(
      page.getByRole(role, { name: "View", exact: true }),
    ).toBeVisible();
    const label = (await page.locator(".kd-switch__label").boundingBox())!;
    expect(label.width).toBeLessThanOrEqual(1);
    await expectNoSidewaysScroll(page);
  });

test("links: options with an address need no JavaScript", async ({ page }) => {
  await openStory(page, "patterns-switch--links");
  await expect(page.getByRole("group", { name: "Language" })).toBeVisible();
  const english = page.getByRole("link", { name: "EN English", exact: true });
  await expect(english).toHaveAttribute("aria-current", "true");
  const german = page.getByRole("link", { name: "DE Deutsch", exact: true });
  await expect(german).toHaveAttribute("href", "#de");
  await expect(german).not.toHaveAttribute("aria-current");
  await page.keyboard.press("Tab");
  await expect(english).toBeFocused();
  await expect(english).toHaveCSS("outline-width", "3px");
});
