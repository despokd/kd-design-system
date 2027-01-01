import "@despokd/kd-design-system/css/floating-bar.css";
import { floatingBarClass } from "../floating-bar.js";
import { define, h } from "./define.js";

/**
 * Stays at the bottom of the window, above every page. The page keeps the same
 * height free at its end, and as `scroll-padding-bottom` on `html`, so the bar
 * never covers the end of the page or what has the focus.
 *
 * @slot default Navigation and controls, such as standalone Links and a ThemeSwitch.
 */
export const FloatingBarElement = define<object>(
  "kd-floating-bar",
  {},
  (_, slot) => h("div", { class: floatingBarClass }, ...slot()),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-floating-bar": InstanceType<typeof FloatingBarElement>;
  }
}
