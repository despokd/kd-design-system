import "@despokd/kd-design-system/css/switch.css";
import { isLinkSwitch, switchClass, type SwitchProps } from "../switch.js";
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
  hideLabel,
}: SwitchProps & ValueProps): HTMLElement {
  const root = { class: switchClass({ variant, minimal, hideLabel }) };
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
  const hint = (text?: string) =>
    !!text && h("span", { class: "kd-switch__hint" }, ` ${text}`);

  if (isLinkSwitch({ options, variant }))
    return h(
      "div",
      {
        class: `${root.class} kd-switch--links`,
        role: "group",
        "aria-labelledby": name,
      },
      h("span", { ...labelClass, id: name }, label),
      h(
        "div",
        { class: "kd-switch__options" },
        ...options.map((option) =>
          h(
            "a",
            {
              class: "kd-switch__option",
              href: option.href,
              hreflang: option.lang,
              lang: option.lang,
              title: option.hint,
              "aria-current": option.value === value ? "true" : undefined,
            },
            h("span", {}, option.label, hint(option.hint)),
          ),
        ),
      ),
    );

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
          {
            class: "kd-switch__option",
            lang: option.lang,
            title: option.hint,
          },
          h("input", {
            type: "radio",
            name,
            value: option.value,
            checked: option.value === value,
          }),
          h("span", {}, option.label, hint(option.hint)),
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
    hideLabel: false,
  },
  renderSwitch,
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-switch": InstanceType<typeof SwitchElement>;
  }
}
