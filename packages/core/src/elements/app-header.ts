import "@despokd/kd-design-system/css/app-header.css";
import {
  appHeaderClass,
  appHeaderDefaults,
  type AppHeaderProps,
} from "../app-header.js";
import { define, h } from "./define.js";

/**
 * @slot default The site's name, inside the link to the start page.
 * @slot navigation Standalone Links to the few main pages. Set `current` on the one that is open.
 * @slot actions Controls at the end, such as a ThemeSwitch.
 */
export const AppHeaderElement = define<Required<AppHeaderProps>>(
  "kd-app-header",
  appHeaderDefaults,
  ({ homeHref, skipLabel, skipHref, minimal, navigationLabel }, slot) => {
    const navigation = slot("navigation");
    const actions = slot("actions");
    return h(
      "header",
      { class: appHeaderClass({ minimal }) },
      h("a", { class: "kd-app-header__skip", href: skipHref }, skipLabel),
      h("a", { class: "kd-app-header__home", href: homeHref }, ...slot()),
      navigation.length > 0 &&
        h(
          "nav",
          { class: "kd-app-header__navigation", "aria-label": navigationLabel },
          ...navigation,
        ),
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
