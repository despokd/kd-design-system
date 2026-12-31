import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export type Theme = "dark" | "light";

export async function openStory(page: Page, id: string, theme: Theme = "dark") {
  await page.goto(
    `/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`,
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
}

export async function expectAccessible(page: Page, include: string) {
  // axe ships this rule disabled; A11Y.md requires it
  const { violations } = await new AxeBuilder({ page })
    .include(include)
    .options({ rules: { "label-content-name-mismatch": { enabled: true } } })
    .analyze();
  expect(violations).toEqual([]);
}

export async function expectNoSidewaysScroll(page: Page) {
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
}
