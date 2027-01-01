import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("the sign is hidden from screen readers, the text fits", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openStory(page, "primitives-readout--long-text");
  await expect(page.locator(".kd-readout__leading")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expectNoSidewaysScroll(page);
});
