import "@despokd/kd-design-system/css/alert.css";
import {
  alertClass,
  alertLabels,
  alertRole,
  type AlertProps,
} from "../alert.js";
import { define, h } from "./define.js";

/** @slot default The message: first what is the case, then what to do. */
export const AlertElement = define<AlertProps>(
  "kd-alert",
  { variant: "info", label: undefined, announce: false },
  (props, slot) =>
    h(
      "div",
      { class: alertClass(props), role: alertRole(props) },
      h(
        "div",
        { class: "kd-alert__label" },
        props.label ?? alertLabels[props.variant!],
      ),
      h("div", { class: "kd-alert__text" }, ...slot()),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-alert": InstanceType<typeof AlertElement>;
  }
}
