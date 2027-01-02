// Patterns without behaviour: names, outline and narrow screens.
import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test.beforeEach(({ page }) =>
  page.setViewportSize({ width: 320, height: 640 }),
);

test("Counter is read as one number with its label", async ({ page }) => {
  await openStory(page, "patterns-counter--default");
  await expect(page.getByRole("paragraph")).toMatchAriaSnapshot(
    `- paragraph: 1736 days since the first release`,
  );
  await openStory(page, "patterns-counter--all-digits");
  await expect(page.locator(".kd-counter__digit")).toHaveCount(10);
  await expectNoSidewaysScroll(page);
});

test("EmptyState has a heading and only the parts it needs", async ({
  page,
}) => {
  await openStory(page, "patterns-emptystate--with-actions");
  await expect(
    page.getByRole("heading", { level: 2, name: "No entries yet" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Create an entry" }),
  ).toBeVisible();
  await expectNoSidewaysScroll(page);
  await openStory(page, "patterns-emptystate--heading-only");
  await expect(page.locator(".kd-empty-state > *")).toHaveCount(1);
});

test("Mention names the series in its own language", async ({ page }) => {
  await openStory(page, "patterns-mention--translated");
  const link = page.getByRole("link", {
    name: "Neon Genesis Evangelion (öffnet einen neuen Tab)",
  });
  await expect(link).toHaveAttribute("href", /de\.wikipedia\.org/);
  await expect(link.locator("[lang=en]")).toHaveText("Neon Genesis Evangelion");
  await expectNoSidewaysScroll(page);
});
