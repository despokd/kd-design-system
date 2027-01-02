import "@despokd/kd-design-system/css/field-group.css";
import { fieldGroupClass, type FieldGroupProps } from "../field-group.js";
import { define, h } from "./define.js";

/**
 * @slot default The fields, each entry in an element of its own. The site lays out what is inside.
 * @slot leading An icon in front of the label.
 * @slot actions Below the fields, such as a quiet Button that adds an entry. After adding, move the focus to the new field; after removing, to this button.
 */
export const FieldGroupElement = define<FieldGroupProps>(
  "kd-field-group",
  { label: "" },
  ({ label }, slot) => {
    const leading = slot("leading");
    const actions = slot("actions");
    return h(
      "fieldset",
      { class: fieldGroupClass },
      h(
        "legend",
        { class: "kd-field-group__label" },
        leading.length > 0 &&
          h("span", { class: "kd-field-group__leading" }, ...leading),
        label,
      ),
      h("div", { class: "kd-field-group__fields" }, ...slot()),
      actions.length > 0 &&
        h("div", { class: "kd-field-group__actions" }, ...actions),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-field-group": InstanceType<typeof FieldGroupElement>;
  }
}
