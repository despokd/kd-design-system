import "@despokd/kd-design-system/css/segmented-control.css";
import {
  segmentedControlClass,
  type SegmentedControlProps,
} from "../segmented-control.js";
import { define, h } from "./define.js";

interface ValueProps {
  /** The option selected at the start, like `value` of an `input` in HTML. Listen to `change` and read `event.target.value` for the choice. */
  value?: string;
}

let count = 0;

export const SegmentedControlElement = define<
  SegmentedControlProps & ValueProps
>(
  "kd-segmented-control",
  { label: "", options: [], value: undefined, minimal: false },
  ({ label, options, value, minimal }) => {
    const name = `kd-segmented-control-${++count}`;
    return h(
      "fieldset",
      { class: segmentedControlClass({ minimal }) },
      h("legend", { class: "kd-segmented-control__label" }, label),
      h(
        "div",
        { class: "kd-segmented-control__options" },
        ...options.map((option) =>
          h(
            "label",
            {
              class: "kd-segmented-control__option",
              title: option.description,
              lang: option.lang,
            },
            h("input", {
              type: "radio",
              name,
              value: option.value,
              checked: option.value === value,
            }),
            h("span", {}, option.label),
            option.description !== undefined &&
              h(
                "span",
                { class: "kd-segmented-control__description" },
                option.description,
              ),
          ),
        ),
      ),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-segmented-control": InstanceType<typeof SegmentedControlElement>;
  }
}
