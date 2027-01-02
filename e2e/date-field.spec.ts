import { expect, test, type Page } from "@playwright/test";
import { openStory } from "./story.js";

const id = (story: string) => `patterns-datefield--${story}`;
const part = (page: Page, name: string) =>
  page.getByRole("textbox", { name, exact: true });
const value = (page: Page) => page.locator(".kd-date-field input[type=hidden]");
const isValid = (page: Page) =>
  part(page, "Day").evaluate((input: HTMLInputElement) =>
    input.checkValidity(),
  );

test("shows a date and reads a new one", async ({ page }) => {
  await openStory(page, id("default"));
  await expect(page.getByRole("group", { name: "Start" })).toBeVisible();
  await expect(part(page, "Day")).toHaveValue("14");
  await expect(part(page, "Month")).toHaveValue("03");
  await expect(part(page, "Year")).toHaveValue("2024");
  await expect(value(page)).toHaveValue("2024-03-14");

  await part(page, "Day").fill("5");
  await part(page, "Month").fill("11");
  await expect(value(page)).toHaveValue("2024-11-05");
  await expect(part(page, "Day")).toHaveValue("5");
});

test("says what is wrong, but not while someone types", async ({ page }) => {
  await openStory(page, id("empty"));
  const error = (text: string) => page.getByText(text);
  await part(page, "Day").fill("31");
  await part(page, "Month").fill("2");
  await expect(error("The date is not complete.")).toBeHidden();
  await part(page, "Year").fill("2024");
  await part(page, "Year").blur();
  await expect(error("This date does not exist.")).toBeVisible();
  await expect(part(page, "Year")).toHaveAttribute("aria-invalid", "true");
  await expect(part(page, "Year")).toHaveAccessibleDescription(
    "This date does not exist.",
  );
  await expect(value(page)).toHaveValue("");
  expect(await isValid(page)).toBe(false);

  await part(page, "Day").fill("29");
  await expect(error("This date does not exist.")).toBeHidden();
  await expect(part(page, "Year")).not.toHaveAttribute("aria-invalid");
  await expect(value(page)).toHaveValue("2024-02-29");
  expect(await isValid(page)).toBe(true);
});

test("the year can be optional", async ({ page }) => {
  await openStory(page, id("year-optional"));
  await expect(part(page, "Year")).toHaveValue("");
  await expect(value(page)).toHaveValue("--02-29");
  expect(await isValid(page)).toBe(true);
  await part(page, "Year").fill("2023");
  await part(page, "Year").blur();
  await expect(page.getByText("This date does not exist.")).toBeVisible();
});

test("dates can have limits", async ({ page }) => {
  await openStory(page, id("limited"));
  await expect(page.getByText("In 2024")).toBeVisible();
  await part(page, "Year").fill("2025");
  await part(page, "Year").blur();
  await expect(
    page.getByText("This date is too early or too late."),
  ).toBeVisible();
});
