import "@despokd/kd-design-system/css/icon-button.css";
import { iconButtonClass, type IconButtonProps } from "../icon-button.js";
import { define, h } from "./define.js";

/** Passed on to the button or link as they are. */
interface NativeProps {
  target?: string;
  rel?: string;
}

/** @slot default The icon, an `svg` of 20px with `aria-hidden="true"`. */
export const IconButtonElement = define<IconButtonProps & NativeProps>(
  "kd-icon-button",
  {
    label: "",
    variant: "secondary",
    href: undefined,
    type: "button",
    disabled: false,
    target: undefined,
    rel: undefined,
  },
  ({ label, variant, href, type, disabled, target, rel }, slot) => {
    const shared = {
      class: iconButtonClass({ variant }),
      "aria-label": label,
      title: label,
    };
    return href === undefined
      ? h("button", { ...shared, type, disabled }, ...slot())
      : h("a", { ...shared, href, target, rel }, ...slot());
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-icon-button": InstanceType<typeof IconButtonElement>;
  }
}
