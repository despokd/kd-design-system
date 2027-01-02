import "@despokd/kd-design-system/css/row.css";
import { rowClass, rowTitleTag, type RowProps } from "../row.js";
import { define, h } from "./define.js";

/**
 * @slot title What the row is about.
 * @slot media In front of the title, such as a small Avatar.
 * @slot meta A short line below the title.
 * @slot default More details, side by side. They move below the title when the row is narrow.
 * @slot actions Buttons at the end. Their labels name the row, such as "Delete entry 3".
 */
export const RowElement = define<RowProps>(
  "kd-row",
  { level: undefined },
  ({ level }, slot) => {
    const media = slot("media");
    const meta = slot("meta");
    const details = slot().filter((node) => node.textContent?.trim());
    const actions = slot("actions");
    return h(
      "div",
      { class: rowClass },
      media.length > 0 && h("div", { class: "kd-row__media" }, ...media),
      h(
        "div",
        { class: "kd-row__text" },
        h(
          // An attribute arrives as text
          rowTitleTag({ level: level && (Number(level) as 2) }),
          { class: "kd-row__title" },
          ...slot("title"),
        ),
        meta.length > 0 && h("div", { class: "kd-row__meta" }, ...meta),
      ),
      details.length > 0 && h("div", { class: "kd-row__details" }, ...details),
      actions.length > 0 && h("div", { class: "kd-row__actions" }, ...actions),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-row": InstanceType<typeof RowElement>;
  }
}
