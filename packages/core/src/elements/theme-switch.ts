import "@despokd/kd-design-system/css/theme-switch.css";
import {
  getTheme,
  onThemeChange,
  setTheme,
  themeLabels,
  themes,
  themeSwitchClass,
  type ThemeSwitchProps,
} from "../theme.js";
import { define, h } from "./define.js";

let count = 0;

export const ThemeSwitchElement = define<Required<ThemeSwitchProps>>(
  "kd-theme-switch",
  { label: "Theme", labels: themeLabels, minimal: false },
  ({ label, labels, minimal }) => {
    const name = `kd-theme-${++count}`;
    const options = themes.map((option) => {
      const checked = option === getTheme();
      const input = h("input", { type: "radio", name, value: option, checked });
      input.addEventListener("change", () => setTheme(option));
      return h(
        "label",
        { class: "kd-theme-switch__option", title: minimal && labels[option] },
        input,
        h("span", { class: "kd-theme-switch__text" }, labels[option]),
      );
    });
    return h(
      "fieldset",
      { class: themeSwitchClass({ minimal }) },
      h("legend", { class: "kd-theme-switch__label" }, label),
      h("div", { class: "kd-theme-switch__options" }, ...options),
    );
  },
  (host) =>
    onThemeChange((theme) => {
      for (const input of host.querySelectorAll("input"))
        input.checked = input.value === theme;
    }),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-theme-switch": InstanceType<typeof ThemeSwitchElement>;
  }
}
