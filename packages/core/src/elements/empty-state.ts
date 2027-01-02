import "@despokd/kd-design-system/css/empty-state.css";
import type { EmptyStateProps } from "../empty-state.js";
import { define, h } from "./define.js";

/**
 * @slot default Why it is empty, or how to fill it, in one sentence.
 * @slot actions Buttons for the next step.
 */
export const EmptyStateElement = define<EmptyStateProps>(
  "kd-empty-state",
  { heading: "", level: 2 },
  ({ heading, level }, slot) => {
    const actions = slot("actions");
    return h(
      "div",
      { class: "kd-empty-state" },
      h(`h${level}`, { class: "kd-empty-state__heading" }, heading),
      slot().some((node) => node.textContent?.trim()) &&
        h("div", { class: "kd-empty-state__text" }, ...slot()),
      actions.length > 0 &&
        h("div", { class: "kd-empty-state__actions" }, ...actions),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-empty-state": InstanceType<typeof EmptyStateElement>;
  }
}
