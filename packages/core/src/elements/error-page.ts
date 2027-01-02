import "@despokd/kd-design-system/css/error-page.css";
import "@despokd/kd-design-system/css/title.css";
import { errorPageCode, type ErrorPageProps } from "../error-page.js";
import { titleClass } from "../title.js";
import { define, h } from "./define.js";

/**
 * @slot default What the visitor can do now, in one or two sentences.
 * @slot actions Links as Buttons, first the one to the start page.
 */
export const ErrorPageElement = define<ErrorPageProps>(
  "kd-error-page",
  { heading: "", code: errorPageCode, level: 1 },
  ({ heading, code = errorPageCode, level }, slot) => {
    const actions = slot("actions");
    return h(
      "div",
      { class: "kd-error-page" },
      h(
        "p",
        { class: "kd-error-page__display" },
        h("span", { class: "kd-error-page__code" }, code),
      ),
      h(`h${level}`, { class: titleClass({ size: "section" }) }, heading),
      slot().some((node) => node.textContent?.trim()) &&
        h("div", { class: "kd-error-page__text" }, ...slot()),
      actions.length > 0 &&
        h("div", { class: "kd-error-page__actions" }, ...actions),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-error-page": InstanceType<typeof ErrorPageElement>;
  }
}
