import "@despokd/kd-design-system/css/button.css";
import { buttonClass, type ButtonProps } from "../button.js";
import { define, h } from "./define.js";

/** Passed on to the button or link as they are. */
interface NativeProps {
  name?: string;
  value?: string;
  form?: string;
  target?: string;
  rel?: string;
  download?: string;
}

/**
 * @slot default The label.
 * @slot leading Short text or icon in front of the label. Text becomes part of the accessible name.
 */
export const ButtonElement = define<ButtonProps & NativeProps>(
  "kd-button",
  {
    variant: "primary",
    size: "medium",
    fullWidth: false,
    href: undefined,
    type: "button",
    disabled: false,
    name: undefined,
    value: undefined,
    form: undefined,
    target: undefined,
    rel: undefined,
    download: undefined,
  },
  (
    {
      variant,
      size,
      fullWidth,
      href,
      type,
      disabled,
      target,
      rel,
      download,
      ...field
    },
    slot,
  ) => {
    const leading = slot("leading");
    const content = [
      leading.length > 0 &&
        h("span", { class: "kd-button__leading" }, ...leading),
      ...slot(),
    ];
    const className = buttonClass({ variant, size, fullWidth });
    return href === undefined
      ? h("button", { ...field, type, disabled, class: className }, ...content)
      : h("a", { href, target, rel, download, class: className }, ...content);
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-button": InstanceType<typeof ButtonElement>;
  }
}
