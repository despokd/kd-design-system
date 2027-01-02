import "@despokd/kd-design-system/css/text-field.css";
import { textFieldClass, type TextFieldProps } from "../text-field.js";
import { define, h } from "./define.js";

interface ValueProps {
  /** The text at the start, like `value` of an `input` in HTML. Listen to `input` and read `event.target.value` for what was typed. */
  value?: string;
}

/** Passed on to the field as they are. */
interface NativeProps {
  type?: string;
  name?: string;
  placeholder?: string;
  autocomplete?: string;
  inputmode?: string;
  maxlength?: string;
  required?: boolean;
  disabled?: boolean;
}

/** Also draws the parts of DateField. */
export function renderTextField(
  {
    label,
    hint,
    error,
    multiline,
    value,
    type,
    ...native
  }: TextFieldProps &
    ValueProps &
    NativeProps & { "aria-describedby"?: string; "aria-invalid"?: string },
  id: string,
): HTMLElement {
  const message = error || hint;
  const attributes = {
    class: "kd-text-field__control",
    id,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": message ? `${id}-message` : undefined,
    ...native,
  };
  return h(
    "div",
    { class: textFieldClass },
    h("label", { class: "kd-text-field__label", for: id }, label),
    multiline
      ? h("textarea", attributes, value ?? "")
      : h("input", { ...attributes, type, value }),
    h(
      "div",
      {
        class: "kd-text-field__message",
        id: `${id}-message`,
        "aria-live": "polite",
      },
      message ?? "",
    ),
  );
}

export const TextFieldElement = define<
  TextFieldProps & ValueProps & NativeProps
>(
  "kd-text-field",
  {
    label: "",
    value: undefined,
    hint: undefined,
    error: undefined,
    multiline: false,
    type: "text",
    name: undefined,
    placeholder: undefined,
    autocomplete: undefined,
    inputmode: undefined,
    maxlength: undefined,
    required: false,
    disabled: false,
  },
  (props, _slot, id) => renderTextField(props, id),
  undefined,
  { patch: true },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-text-field": InstanceType<typeof TextFieldElement>;
  }
}
