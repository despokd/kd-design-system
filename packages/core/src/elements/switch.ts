import "@despokd/kd-design-system/css/switch.css";
import { switchClass, type SwitchProps } from "../switch.js";
import { define, h } from "./define.js";

interface ValueProps {
  /** The option selected at the start, like `value` of an `input` in HTML. Listen to `change` and read `event.target.value` for the choice. */
  value?: string;
}

let count = 0;

/** Also draws ThemeSwitch. */
export function renderSwitch({
  label,
  options,
  value,
  variant,
  minimal,
}: SwitchProps & ValueProps): HTMLElement {
  const root = { class: switchClass({ variant, minimal }) };
  const labelClass = { class: "kd-switch__label" };

  if (variant === "dropdown")
    return h(
      "label",
      root,
      h("span", labelClass, label),
      h(
        "span",
        { class: "kd-switch__field" },
        h(
          "select",
          { class: "kd-switch__select" },
          ...options.map((option) =>
            h(
              "option",
              {
                value: option.value,
                lang: option.lang,
                selected: option.value === value,
              },
              option.label,
            ),
          ),
        ),
      ),
    );

  const name = `kd-switch-${++count}`;
  return h(
    "fieldset",
    root,
    h("legend", labelClass, label),
    h(
      "div",
      { class: "kd-switch__options" },
      ...options.map((option) =>
        h(
          "label",
          { class: "kd-switch__option", lang: option.lang },
          h("input", {
            type: "radio",
            name,
            value: option.value,
            checked: option.value === value,
          }),
          h("span", {}, option.label),
        ),
      ),
    ),
  );
}

export const SwitchElement = define<SwitchProps & ValueProps>(
  "kd-switch",
  {
    label: "",
    options: [],
    value: undefined,
    variant: "inline",
    minimal: false,
  },
  renderSwitch,
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-switch": InstanceType<typeof SwitchElement>;
  }
}
