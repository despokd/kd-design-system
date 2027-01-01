// The start page of components.kdomaratius.de, served by route from its files.
import { existsSync, readFileSync } from "node:fs";
import { extname } from "node:path";
import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll } from "./story.js";

const types: Record<string, string> = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
};

test.beforeEach(async ({ page }) => {
  await page.route("**/start/**", (route) => {
    const path = new URL(route.request().url()).pathname.slice(7);
    const file = new URL(
      path.startsWith("kd/")
        ? `../packages/core/dist/${path.slice(3)}`
        : `../site/${path || "index.html"}`,
      import.meta.url,
    );
    return existsSync(file)
      ? route.fulfill({
          contentType: types[extname(file.pathname)],
          body: readFileSync(file),
        })
      : route.fulfill({ status: 404 });
  });
});

test("leads to the three Storybooks", async ({ page }) => {
  const missing: string[] = [];
  page.on("response", (response) => {
    if (!response.ok()) missing.push(response.url());
  });
  await page.goto("/start/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "KD Design System",
  );
  const links = page.getByRole("main").getByRole("listitem").getByRole("link");
  await expect(links).toHaveText([
    /^01\s*Web Components$/,
    /^02\s*Svelte$/,
    /^03\s*Vue$/,
  ]);
  for (const [index, href] of ["web-components/", "svelte/", "vue/"].entries())
    await expect(links.nth(index)).toHaveAttribute("href", href);
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Source code" }),
  ).toBeVisible();
  expect(missing).toEqual([]);
});

test("fits a 320px screen and remembers the theme", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/start/");
  await page.getByRole("radio", { name: "Light" }).click();
  await expectNoSidewaysScroll(page);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked();
});
