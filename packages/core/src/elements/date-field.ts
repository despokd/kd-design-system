import "@despokd/kd-design-system/css/text-field.css";
import "@despokd/kd-design-system/css/date-field.css";
import {
  dateFieldLabels,
  dateParts,
  parseDate,
  readDate,
  setDateValidity,
  type DateFieldProps,
  type DateParts,
} from "../date-field.js";
import { define, h } from "./define.js";
import { renderTextField } from "./text-field.js";

interface ValueProps {
  /** The date at the start. The hidden field with the given `name` has the current one, empty while the date is wrong. */
  value?: string;
}

/** Shows or clears what is wrong, without drawing the fields again. */
function update(host: HTMLElement & DateFieldProps, left: boolean) {
  const inputs = [
    ...host.querySelectorAll<HTMLInputElement>(".kd-text-field__control"),
  ];
  const parts = Object.fromEntries(
    dateParts.map((part, index) => [part, inputs[index]!.value]),
  ) as unknown as DateParts;
  const { value, problem } = readDate(parts, host);
  const labels = host.labels ?? dateFieldLabels;
  setDateValidity(host, problem && labels[problem]);
  host.querySelector<HTMLInputElement>("input[type=hidden]")!.value = value;

  // Nobody has finished typing before leaving the fields
  if (problem && !left) return;
  const message = host.querySelector(".kd-date-field__message")!;
  message.classList.toggle("kd-date-field__message--error", !!problem);
  message.textContent = problem ? labels[problem] : (host.hint ?? "");
  for (const input of inputs)
    if (problem) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", message.id);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
}

export const DateFieldElement = define<DateFieldProps & ValueProps>(
  "kd-date-field",
  {
    label: "",
    value: undefined,
    yearOptional: false,
    min: undefined,
    max: undefined,
    hint: undefined,
    labels: dateFieldLabels,
    name: undefined,
  },
  ({ label, value, hint, labels = dateFieldLabels, name }, _slot, id) => {
    const parts = parseDate(value);
    return h(
      "fieldset",
      { class: "kd-date-field" },
      h("legend", { class: "kd-date-field__label" }, label),
      h(
        "div",
        { class: "kd-date-field__parts" },
        ...dateParts.map((part) =>
          h(
            "div",
            { class: `kd-date-field__part kd-date-field__part--${part}` },
            renderTextField(
              {
                label: labels[part],
                value: parts[part],
                type: "text",
                inputmode: "numeric",
                maxlength: part === "year" ? "4" : "2",
                autocomplete: "off",
              },
              `${id}-${part}`,
            ),
          ),
        ),
      ),
      h(
        "div",
        {
          class: "kd-date-field__message",
          id: `${id}-message`,
          "aria-live": "polite",
        },
        hint ?? "",
      ),
      h("input", { type: "hidden", name, value: value ?? "" }),
    );
  },
  (host) => {
    const onInput = () => update(host as HTMLElement & DateFieldProps, false);
    const onLeave = (event: FocusEvent) => {
      if (!host.contains(event.relatedTarget as Node | null))
        update(host as HTMLElement & DateFieldProps, true);
    };
    host.addEventListener("input", onInput);
    host.addEventListener("focusout", onLeave);
    return () => {
      host.removeEventListener("input", onInput);
      host.removeEventListener("focusout", onLeave);
    };
  },
  { patch: true },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-date-field": InstanceType<typeof DateFieldElement>;
  }
}
