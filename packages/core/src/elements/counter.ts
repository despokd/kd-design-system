import "@despokd/kd-design-system/css/counter.css";
import { counterDigits, type CounterProps } from "../counter.js";
import { define, h } from "./define.js";

export const CounterElement = define<CounterProps>(
  "kd-counter",
  { value: 0, label: "" },
  ({ value, label }) =>
    h(
      "p",
      { class: "kd-counter" },
      h(
        "span",
        { class: "kd-counter__digits", "aria-hidden": "true" },
        ...counterDigits(value).map((digit) =>
          h("span", { class: "kd-counter__digit", "data-digit": digit }),
        ),
      ),
      h("span", { class: "kd-counter__value" }, String(value)),
      " ",
      h("span", { class: "kd-counter__label" }, label),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-counter": InstanceType<typeof CounterElement>;
  }
}
