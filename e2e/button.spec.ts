import { expect, test } from "@playwright/test";
import {
  expectAccessible,
  expectNoSidewaysScroll,
  openStory,
} from "./story.js";

const id = (story: string) => `primitives-button--${story}`;

const stories = [
  "primary",
  "secondary",
  "quiet",
  "danger",
  "large",
  "disabled",
  "with-leading",
  "as-link",
  "long-text",
];

for (const story of stories)
  for (const theme of ["dark", "light"] as const)
    test(`${story} is accessible in ${theme}`, async ({ page }) => {
      await openStory(page, id(story), theme);
      await expect(page.locator(".kd-button")).toBeVisible();
      await expectAccessible(page, "#storybook-root");
    });

for (const key of ["Enter", "Space"])
  test(`${key} presses the focused button`, async ({ page }) => {
    await openStory(page, id("primary"));
    const button = page.getByRole("button", { name: "Send message" });
    await button.evaluate((element) =>
      element.addEventListener("click", () => (document.title = "pressed")),
    );
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("outline-width", "3px");
    await page.keyboard.press(key);
    await expect(page).toHaveTitle("pressed");
  });

test("does not submit a form unless asked to", async ({ page }) => {
  await openStory(page, id("primary"));
  await expect(page.getByRole("button")).toHaveAttribute("type", "button");
});

test("disabled button cannot be focused or pressed", async ({ page }) => {
  await openStory(page, id("disabled"));
  const button = page.getByRole("button", { name: "Save changes" });
  await expect(button).toBeDisabled();
  await page.keyboard.press("Tab");
  await expect(button).not.toBeFocused();
});

test("href turns the button into a link", async ({ page }) => {
  await openStory(page, id("as-link"));
  const link = page.getByRole("link", { name: "View projects" });
  await expect(link).toHaveAttribute("href", "#projects");
  await expect(page.getByRole("button")).toHaveCount(0);
});

test("leading content comes first in the name", async ({ page }) => {
  await openStory(page, id("with-leading"));
  await expect(
    page.getByRole("button", { name: /^01\s*Open project$/ }),
  ).toBeVisible();
});

test("is at least 44px high", async ({ page }) => {
  await openStory(page, id("primary"));
  const box = await page.getByRole("button").boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
});

test("long text wraps at 320px and with wider text spacing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, id("long-text"));
  await expectNoSidewaysScroll(page);
  await page.addStyleTag({
    content:
      "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}",
  });
  await expectNoSidewaysScroll(page);
  const clipped = await page
    .getByRole("button")
    .evaluate((element) => element.scrollHeight > element.clientHeight);
  expect(clipped).toBe(false);
});
