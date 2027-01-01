import { expect, test } from "@playwright/test";
import { linkHubLine } from "../packages/core/src/link-hub.js";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = "patterns-linkhub--default";

test("the board shows the link under the pointer or the focus", async ({
  page,
}) => {
  await openStory(page, id);
  const name = (label: string) =>
    page.locator(".kd-link-hub__name", { hasText: label });
  await expect(name("Photos")).toBeHidden();

  await page.getByRole("link", { name: /Photos/ }).hover();
  await expect(name("Photos")).toBeVisible();
  await expect(name("Code")).toBeHidden();

  await page.mouse.move(0, 0);
  await expect(name("Photos")).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Portfolio" })).toBeFocused();
  await expect(name("Portfolio")).toBeVisible();
});

test("names of links hold no number and nothing of the board", async ({
  page,
}) => {
  await openStory(page, id);
  await expect(page.getByRole("list")).toMatchAriaSnapshot(`
    - list:
      - listitem:
        - link "Portfolio"
      - listitem:
        - link "Photos photos.example/alex"
      - listitem:
        - link "Code code.example/alex"
      - listitem:
        - link "Videos videos.example/@alex"
      - listitem:
        - link "Support my work tips.example/alex"
  `);
});

test("every line ends in the middle of its link", async ({ page }) => {
  for (const story of [id, "patterns-linkhub--long-text"]) {
    await openStory(page, story);
    await page.locator(".kd-link-hub").waitFor();
    const gaps = await page.locator(".kd-link-hub__item").evaluateAll((items) =>
      items.map((item) => {
        const link = item.querySelector("a")!.getBoundingClientRect();
        const path = item.querySelector("path")!;
        const end = path
          .getPointAtLength(path.getTotalLength())
          .matrixTransform(path.getScreenCTM()!);
        return [end.x - link.x, end.y - (link.y + link.height / 2)];
      }),
    );
    for (const gap of gaps.flat()) expect(Math.abs(gap)).toBeLessThan(1.5);
  }
});

test("nothing scrolls sideways, and the board is left out at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const story of [id, "patterns-linkhub--long-text"]) {
    await openStory(page, story);
    await expect(page.getByRole("link").first()).toBeVisible();
    await expect(page.locator(".kd-link-hub__board")).toBeHidden();
    await expectNoSidewaysScroll(page);
  }
});

test("lines never cross, for one to twelve links", () => {
  for (let count = 1; count <= 12; count++) {
    const lines = Array.from({ length: count }, (_, index) => {
      const [, start, bend, arrive, end] = linkHubLine(index, count)
        .match(/^M0 (.+)H(.+)L(.+) (.+)H400$/)!
        .map(Number);
      return (x: number) =>
        x <= bend!
          ? start!
          : x >= arrive!
            ? end!
            : start! + ((end! - start!) * (x - bend!)) / (arrive! - bend!);
    });
    for (let x = 0; x <= 400; x += 5)
      for (let index = 1; index < count; index++)
        expect(lines[index]!(x)).toBeGreaterThan(lines[index - 1]!(x));
  }
});
