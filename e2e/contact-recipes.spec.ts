// What only shows once the components stand together.
import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, openStory } from "./story.js";

test("ContactRow: headings, links and buttons name the person", async ({
  page,
}) => {
  await openStory(page, "recipes-contactrow--default");
  const row = page.getByRole("listitem").first();
  await expect(row.getByRole("heading", { level: 2 })).toHaveText(
    "Alex Example",
  );
  await expect(
    row.getByRole("link", { name: "alex@example.org" }),
  ).toBeVisible();
  await expect(
    row.getByRole("button", { name: "Delete Alex Example" }),
  ).toBeVisible();

  await page.setViewportSize({ width: 320, height: 640 });
  await expectNoSidewaysScroll(page);
});

test("FormDialog: Escape closes an open list before the dialog", async ({
  page,
}) => {
  await openStory(page, "recipes-formdialog--default");
  const dialog = page.getByRole("dialog", { name: "Alex Example" });
  const email = dialog.getByRole("group", { name: "Email" });
  await expect(email.getByRole("textbox")).toHaveCount(2);
  const field = email.locator("summary").first();
  await field.click();
  await expect(email.getByRole("checkbox").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(email.getByRole("checkbox").first()).toBeHidden();
  await expect(dialog).toBeVisible();

  await page.setViewportSize({ width: 320, height: 640 });
  await expectNoSidewaysScroll(page);
  expect(
    await dialog.evaluate(
      (element) => element.scrollWidth - element.clientWidth,
    ),
  ).toBe(0);
});
