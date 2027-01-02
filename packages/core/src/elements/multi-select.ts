import "@despokd/kd-design-system/css/multi-select.css";
import { dismissDisclosure } from "../disclosure.js";
import {
  multiSelectEmptyLabel,
  multiSelectSummary,
  type MultiSelectProps,
} from "../multi-select.js";
import { define, h } from "./define.js";

interface ValueProps {
  /** The options selected at the start. Listen to `change` and read the checked boxes for the choice. */
  value?: string[];
}

export const MultiSelectElement = define<MultiSelectProps & ValueProps>(
  "kd-multi-select",
  {
    label: "",
    options: [],
    value: [],
    emptyLabel: multiSelectEmptyLabel,
    name: undefined,
  },
  ({ label, options, value = [], emptyLabel, name }) =>
    h(
      "fieldset",
      { class: "kd-multi-select" },
      h("legend", { class: "kd-multi-select__label" }, label),
      h(
        "details",
        { class: "kd-multi-select__field" },
        h(
          "summary",
          { class: "kd-multi-select__summary" },
          h("span", {}, multiSelectSummary(options, value, emptyLabel)),
        ),
        h(
          "div",
          { class: "kd-multi-select__list" },
          ...options.map((option) =>
            h(
              "label",
              { class: "kd-multi-select__option", lang: option.lang },
              h("input", {
                type: "checkbox",
                name,
                value: option.value,
                checked: value.includes(option.value),
              }),
              h("span", {}, option.label),
            ),
          ),
        ),
      ),
    ),
  (host) => {
    const element = host as HTMLElement & MultiSelectProps;
    const update = () => {
      const checked = [
        ...host.querySelectorAll<HTMLInputElement>("input:checked"),
      ].map((input) => input.value);
      host.querySelector("summary span")!.textContent = multiSelectSummary(
        element.options,
        checked,
        element.emptyLabel,
      );
    };
    host.addEventListener("change", update);
    const stop = dismissDisclosure(host.querySelector("details")!);
    return () => {
      host.removeEventListener("change", update);
      stop();
    };
  },
  { patch: true },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-multi-select": InstanceType<typeof MultiSelectElement>;
  }
}
