import "@despokd/kd-design-system/css/filter-group.css";
import type { FilterGroupProps } from "../filter-group.js";
import { define, h } from "./define.js";

interface ValueProps {
  /** The option selected at the start, like `value` of an `input` in HTML. Listen to `change` and read `event.target.value` for the choice. */
  value?: string;
}

export const FilterGroupElement = define<FilterGroupProps & ValueProps>(
  "kd-filter-group",
  { label: "", options: [], value: undefined, unit: undefined },
  ({ label, options, value, unit }, _, id) =>
    h(
      "fieldset",
      { class: "kd-filter-group" },
      h("legend", { class: "kd-filter-group__legend" }, label),
      h(
        "div",
        { class: "kd-filter-group__options" },
        ...options.map((option) =>
          h(
            "label",
            { class: "kd-filter-group__option" },
            h("input", {
              type: "radio",
              name: id,
              value: option.value,
              checked: option.value === value,
            }),
            h("span", { class: "kd-filter-group__label" }, option.label),
            " ",
            !option.all &&
              h("span", {
                class: "kd-filter-group__bar",
                style: `--kd-count: ${option.count}`,
              }),
            h(
              "span",
              {
                class: option.all
                  ? "kd-filter-group__count kd-filter-group__count--all"
                  : "kd-filter-group__count",
              },
              String(option.count),
              !!unit &&
                h("span", { class: "kd-filter-group__unit" }, ` ${unit}`),
            ),
          ),
        ),
      ),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-filter-group": InstanceType<typeof FilterGroupElement>;
  }
}
