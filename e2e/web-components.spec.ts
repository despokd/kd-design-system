// What only the web components can get wrong. Runs on a page without a build
// step: kd.js and kd.css are all it loads.
import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const dist = (file: string) =>
  readFileSync(
    new URL(`../packages/core/dist/${file}`, import.meta.url),
    "utf8",
  );

async function open(page: Page, body: string) {
  await page.route("**/kd.js", (route) =>
    route.fulfill({ contentType: "text/javascript", body: dist("kd.js") }),
  );
  await page.route("**/page", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="en"><head><title>Page</title><style>${dist("kd.css")}</style>
        <script type="module" src="./kd.js"></script></head><body class="kd">${body}</body></html>`,
    }),
  );
  await page.goto("/page");
  await expect(page.locator(".kd-button").first()).toBeVisible();
}

const kdButton = (page: Page) => page.locator("kd-button");

test("a button submits its form with name and value", async ({ page }) => {
  await open(
    page,
    `<form action="/page"><kd-button type="submit" name="answer" value="yes">Send</kd-button></form>`,
  );
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page).toHaveURL(/\?answer=yes$/);
});

test("a click is heard on the element, and only while enabled", async ({
  page,
}) => {
  await open(page, `<kd-button>Count</kd-button>`);
  await kdButton(page).evaluate((element) =>
    element.addEventListener("click", () => (document.title += "!")),
  );
  await page.getByRole("button").click();
  await kdButton(page).evaluate((element: HTMLElement) => element.click());
  await expect(page).toHaveTitle("Page!!");
  await kdButton(page).evaluate((element) =>
    element.setAttribute("disabled", ""),
  );
  await page.getByRole("button").click({ force: true });
  await expect(page).toHaveTitle("Page!!");
});

test("changing a property keeps the focus", async ({ page }) => {
  await open(page, `<kd-button>Save</kd-button>`);
  const button = page.getByRole("button");
  await kdButton(page).evaluate((element) => element.focus());
  await expect(button).toBeFocused();
  await kdButton(page).evaluate((element) =>
    Object.assign(element, { variant: "danger" }),
  );
  await expect(button).toHaveClass("kd-button kd-button--danger");
  await expect(button).toBeFocused();
});

test("text can be replaced and added later", async ({ page }) => {
  await open(page, `<kd-button>Old</kd-button>`);
  await kdButton(page).evaluate((element) => (element.textContent = "New"));
  await expect(page.getByRole("button", { name: /^New$/ })).toBeVisible();
  await kdButton(page).evaluate((element) => element.append(" text"));
  await expect(page.getByRole("button", { name: /^New text$/ })).toBeVisible();
});

test("moving an element keeps it intact", async ({ page }) => {
  await open(page, `<kd-button>Move</kd-button><main></main>`);
  await kdButton(page).evaluate((element) =>
    document.querySelector("main")!.append(element),
  );
  await expect(page.locator("main button")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^Move$/ })).toBeVisible();
});

test("an element made by a script works, whatever comes first", async ({
  page,
}) => {
  await open(page, `<kd-button>First</kd-button>`);
  await page.evaluate(() => {
    const button = document.createElement("kd-button");
    document.body.append(button);
    Object.assign(button, { href: "#end" });
    button.textContent = "To the end";
  });
  await expect(page.getByRole("link", { name: "To the end" })).toHaveAttribute(
    "href",
    "#end",
  );
});

test("the theme switch takes translated labels as JSON", async ({ page }) => {
  await open(
    page,
    `<kd-button>x</kd-button><kd-theme-switch label="Farbschema" labels='{"system":"System","dark":"Dunkel","light":"Hell"}'></kd-theme-switch>`,
  );
  await expect(page.getByRole("group", { name: "Farbschema" })).toBeVisible();
  await page.getByRole("radio", { name: "Dunkel" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("a title can change its level", async ({ page }) => {
  await open(
    page,
    `<kd-button>x</kd-button><kd-title level="1">Name</kd-title>`,
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Name");
  await page
    .locator("kd-title")
    .evaluate((element) => Object.assign(element, { level: 3 }));
  await expect(page.getByRole("heading")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 3 })).toHaveText("Name");
});

test("a field keeps its text and focus when a property changes", async ({
  page,
}) => {
  await open(
    page,
    `<kd-button>x</kd-button><kd-text-field label="Name"></kd-text-field>`,
  );
  const field = page.getByRole("textbox", { name: "Name" });
  await field.pressSequentially("Al");
  await page
    .locator("kd-text-field")
    .evaluate((element) => Object.assign(element, { error: "Too short" }));
  await expect(field).toHaveAccessibleDescription("Too short");
  await expect(field).toBeFocused();
  await expect(field).toHaveValue("Al");
});

test("a dialog can refuse to close, and says when it has closed", async ({
  page,
}) => {
  await open(
    page,
    `<kd-button>x</kd-button><kd-modal heading="Draft">Text</kd-modal>`,
  );
  const modal = page.locator("kd-modal");
  await modal.evaluate((element) => {
    element.addEventListener("cancel", (event) => event.preventDefault(), {
      once: true,
    });
    element.addEventListener("close", () => (document.title = "Closed"));
    Object.assign(element, { open: true });
  });
  const dialog = page.getByRole("dialog", { name: "Draft" });
  await dialog.getByText("Text").click();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveTitle("Closed");
});

test("Modal: a question of the site lands on top when the browser closes it", async ({
  page,
}) => {
  await open(
    page,
    `<kd-button>x</kd-button><kd-modal heading="Draft">Text</kd-modal><kd-modal heading="Discard?"><kd-button slot="actions">Keep</kd-button></kd-modal>`,
  );
  const draft = page.locator("kd-modal").first();
  await draft.evaluate((element) => {
    element.addEventListener("cancel", (event) => {
      event.preventDefault();
      Object.assign(element.nextElementSibling!, { open: true });
    });
    Object.assign(element, { open: true });
  });
  // What a browser does on a second Escape, without asking the page
  await draft.locator("dialog").evaluate((dialog: HTMLDialogElement) => {
    dialog.close();
  });
  await page.getByRole("button", { name: "Keep" }).click();
  await expect(draft.locator("dialog")).toBeVisible();
});
