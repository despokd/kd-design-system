import { expect, test } from "@playwright/test";
import { openStory } from "./story.js";

test("says what is loading, stands still with reduced motion", async ({
  page,
}) => {
  await openStory(page, "primitives-loading--small");
  await expect(page.getByRole("status")).toHaveText("Sending");
  const cell = page.locator(".kd-loading__cell").first();
  await expect(cell).toHaveCSS("animation-name", "kd-loading");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(cell).toHaveCSS("animation-name", "none");
});
