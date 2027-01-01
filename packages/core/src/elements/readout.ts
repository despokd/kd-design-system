import "@despokd/kd-design-system/css/readout.css";
import type { ReadoutProps } from "../readout.js";
import { define, h } from "./define.js";

/**
 * @slot default The statement, one or two sentences.
 * @slot leading Decoration in front of the text, such as an emoji. Hidden from screen readers.
 */
export const ReadoutElement = define<ReadoutProps>(
  "kd-readout",
  { label: undefined },
  ({ label }, slot) => {
    const leading = slot("leading");
    return h(
      "div",
      { class: "kd-readout" },
      h(
        "div",
        { class: "kd-readout__screen" },
        label !== undefined && h("p", { class: "kd-readout__label" }, label),
        h(
          "p",
          { class: "kd-readout__text" },
          leading.length > 0 &&
            h(
              "span",
              { class: "kd-readout__leading", "aria-hidden": "true" },
              ...leading,
            ),
          h("span", {}, ...slot()),
        ),
      ),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-readout": InstanceType<typeof ReadoutElement>;
  }
}
