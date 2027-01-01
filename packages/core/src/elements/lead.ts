import "@despokd/kd-design-system/css/lead.css";
import { define, h } from "./define.js";

/**
 * @slot default The statement, one or two sentences.
 * @slot leading Decoration in front of the text, such as an emoji. Hidden from screen readers.
 */
export const LeadElement = define<object>("kd-lead", {}, (_, slot) => {
  const leading = slot("leading");
  return h(
    "p",
    { class: "kd-lead" },
    leading.length > 0 &&
      h(
        "span",
        { class: "kd-lead__leading", "aria-hidden": "true" },
        ...leading,
      ),
    h("span", { class: "kd-lead__text" }, ...slot()),
  );
});

declare global {
  interface HTMLElementTagNameMap {
    "kd-lead": InstanceType<typeof LeadElement>;
  }
}
