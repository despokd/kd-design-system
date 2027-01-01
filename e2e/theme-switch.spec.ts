import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

declare global {
  interface Window {
    first: string;
    reports: string[];
    setTheme: (theme: string) => void;
  }
}

const id = "patterns-themeswitch--default";
const dist = (file: string) =>
  readFileSync(
    new URL(`../packages/core/dist/${file}`, import.meta.url),
    "utf8",
  );

const html = (page: Page) => page.locator("html");
const option = (page: Page, name: string) => page.getByRole("radio", { name });
const stored = (page: Page) =>
  page.evaluate(() => localStorage.getItem("kd-theme"));

test("applies and stores the choice", async ({ page }) => {
  await openStory(page, id);
  await expect(option(page, "Dark")).toBeChecked();

  await option(page, "Light").click();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
  expect(await stored(page)).toBe("light");

  await option(page, "System").click();
  await expect(html(page)).not.toHaveAttribute("data-theme");
  expect(await stored(page)).toBeNull();
});

test("is one tab stop, arrow keys change the theme", async ({ page }) => {
  await openStory(page, id);
  await expect(page.getByRole("group", { name: "Theme" })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(option(page, "Dark")).toBeFocused();
  await expect(option(page, "Dark")).toHaveCSS("outline-width", "3px");
  await page.keyboard.press("ArrowRight");
  await expect(option(page, "Light")).toBeFocused();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
});

test("options are 44px high and fit a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "patterns-themeswitch--translated");
  const box = await page.locator("label", { hasText: "Dunkel" }).boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
  await expectNoSidewaysScroll(page);
});

test("minimal: icons keep their names, size and keyboard", async ({ page }) => {
  await openStory(page, "patterns-themeswitch--minimal");
  await expect(page.getByRole("group", { name: "Theme" })).toBeVisible();
  for (const name of ["System", "Dark", "Light"]) {
    await expect(option(page, name)).toBeVisible();
    await expect(page.getByTitle(name)).toBeVisible();
    const box = await page.getByTitle(name).boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);
  }
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect(option(page, "Light")).toBeFocused();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
});

test("several switches on a page stay independent and in step", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=patterns-themeswitch--docs&viewMode=docs");
  const groups = page.locator("fieldset.kd-theme-switch");
  await expect(groups).toHaveCount(4);
  for (const group of await groups.all())
    await expect(group.locator("input:checked")).toHaveValue("dark");
});

test("follows a change in another tab", async ({ page, context }) => {
  await openStory(page, id);
  const other = await context.newPage();
  await openStory(other, id);
  await option(other, "Light").click();
  await expect(option(page, "Light")).toBeChecked();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
});

test("still works when storage is blocked", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("blocked", "SecurityError");
      },
    }),
  );
  await openStory(page, id);
  await option(page, "Light").click();
  await expect(html(page)).toHaveAttribute("data-theme", "light");
});

test.describe("on a website", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/theme.js", (route) =>
      route.fulfill({ contentType: "text/javascript", body: dist("theme.js") }),
    );
    await page.route("**/website", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<!doctype html><html lang="en"><head><title>Website</title>
          <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff">
          <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000">
          <script>${dist("theme-init.js")}</script><style>${dist("base.css")}</style></head>
          <body class="kd"><script>window.first = getComputedStyle(document.body).backgroundColor</script>
          <script type="module">
            import { onThemeChange, setTheme } from "./theme.js";
            window.setTheme = setTheme;
            window.reports = [];
            onThemeChange((...report) => window.reports.push(report.join()));
          </script></body></html>`,
      }),
    );
  });

  const first = (page: Page) => page.evaluate(() => window.first);
  const lastReport = (page: Page) =>
    expect.poll(() => page.evaluate(() => window.reports.at(-1)));
  const set = (page: Page, theme: string) =>
    page.evaluate((value) => window.setTheme(value), theme);
  const activeColor = (page: Page) =>
    page.evaluate(
      () =>
        [
          ...document.querySelectorAll<HTMLMetaElement>("[name=theme-color]"),
        ].find((meta) => matchMedia(meta.media).matches)?.content,
    );

  test("the stored theme is there before anything is drawn", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/website");
    expect(await first(page)).toBe("rgb(5, 5, 5)");
    await set(page, "light");
    await page.reload();
    expect(await first(page)).toBe("rgb(246, 243, 236)");
  });

  test("reports changes of the switch and the device", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/website");
    await lastReport(page).toBe("system,dark");
    await page.emulateMedia({ colorScheme: "light" });
    await lastReport(page).toBe("system,light");
    await set(page, "dark");
    await lastReport(page).toBe("dark,dark");
    await set(page, "system");
    await lastReport(page).toBe("system,light");
  });

  test("the browser bar follows the choice", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/website");
    expect(await activeColor(page)).toBe("#000");
    await set(page, "light");
    expect(await activeColor(page)).toBe("#fff");
    await set(page, "system");
    expect(await activeColor(page)).toBe("#000");
  });
});
