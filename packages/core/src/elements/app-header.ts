import "@despokd/kd-design-system/css/app-header.css";
import { appHeaderDefaults, type AppHeaderProps } from "../app-header.js";
import { define, h } from "./define.js";

/**
 * @slot default The site's name, inside the link to the start page.
 * @slot actions Controls at the end, such as a ThemeSwitch.
 */
export const AppHeaderElement = define<Required<AppHeaderProps>>(
  "kd-app-header",
  appHeaderDefaults,
  ({ homeHref, skipLabel, skipHref }, slot) => {
    const actions = slot("actions");
    return h(
      "header",
      { class: "kd-app-header" },
      h("a", { class: "kd-app-header__skip", href: skipHref }, skipLabel),
      h("a", { class: "kd-app-header__home", href: homeHref }, ...slot()),
      actions.length > 0 &&
        h("div", { class: "kd-app-header__actions" }, ...actions),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-app-header": InstanceType<typeof AppHeaderElement>;
  }
}
