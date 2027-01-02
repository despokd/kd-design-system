import "@despokd/kd-design-system/css/panel.css";
import { panelClass, type PanelProps } from "../panel.js";
import { define, h } from "./define.js";

/** @slot default What matters most in this place. Set `--kd-panel-space` to `0` for an image that reaches the edge. */
export const PanelElement = define<PanelProps>(
  "kd-panel",
  { variant: "accent" },
  (props, slot) =>
    h(
      "div",
      { class: panelClass(props) },
      h("div", { class: "kd-panel__body" }, ...slot()),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-panel": InstanceType<typeof PanelElement>;
  }
}
