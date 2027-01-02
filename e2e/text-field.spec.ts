import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

const id = (story: string) => `primitives-textfield--${story}`;

test("has a label, takes text and shows the focus", async ({ page }) => {
  await openStory(page, id("default"));
  const field = page.getByRole("textbox", { name: "Email address" });
  await page.keyboard.press("Tab");
  await expect(field).toBeFocused();
  await expect(field).toHaveCSS("outline-width", "3px");
  await page.keyboard.type("alex@example.com");
  await expect(field).toHaveValue("alex@example.com");
  expect((await field.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("the hint and the error belong to the field", async ({ page }) => {
  await openStory(page, id("with-hint"));
  const field = page.getByRole("textbox");
  await expect(field).toHaveAccessibleDescription("Only used to answer you.");
  await expect(field).not.toHaveAttribute("aria-invalid");

  await openStory(page, id("invalid"));
  await expect(field).toHaveValue("alex@");
  await expect(field).toHaveAccessibleDescription(
    "The part after the @ is missing.",
  );
  await expect(field).toHaveAttribute("aria-invalid", "true");
});

test("several lines, and disabled", async ({ page }) => {
  await openStory(page, id("multiline"));
  const message = page.getByRole("textbox", { name: "Message" });
  await message.fill("One\nTwo");
  await expect(message).toHaveValue("One\nTwo");

  await openStory(page, id("disabled"));
  await expect(page.getByRole("textbox")).toBeDisabled();
});

test("nothing scrolls sideways at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, id("long-text"));
  await expect(page.getByRole("textbox")).toBeVisible();
  await expectNoSidewaysScroll(page);
});
