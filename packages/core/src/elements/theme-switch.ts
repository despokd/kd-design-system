import {
  getTheme,
  onThemeChange,
  setTheme,
  themeLabels,
  themeOptions,
  type Theme,
  type ThemeSwitchProps,
} from "../theme.js";
import { define } from "./define.js";
import { renderSwitch } from "./switch.js";

export const ThemeSwitchElement = define<Required<ThemeSwitchProps>>(
  "kd-theme-switch",
  {
    label: "Theme",
    labels: themeLabels,
    variant: "inline",
    minimal: false,
    hideLabel: false,
  },
  ({ labels, ...props }) => {
    const root = renderSwitch({
      ...props,
      options: themeOptions(labels),
      value: getTheme(),
    });
    for (const field of root.querySelectorAll<
      HTMLInputElement | HTMLSelectElement
    >("input, select"))
      field.addEventListener("change", () => setTheme(field.value as Theme));
    return root;
  },
  (host) =>
    onThemeChange((theme) => {
      for (const input of host.querySelectorAll("input"))
        input.checked = input.value === theme;
      for (const select of host.querySelectorAll("select"))
        select.value = theme;
    }),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-theme-switch": InstanceType<typeof ThemeSwitchElement>;
  }
}
