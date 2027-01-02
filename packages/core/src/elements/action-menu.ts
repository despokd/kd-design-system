import "@despokd/kd-design-system/css/action-menu.css";
import { actionMenuClass, type ActionMenuProps } from "../action-menu.js";
import { dismissDisclosure } from "../disclosure.js";
import { define, h } from "./define.js";

/** @slot default Full-width Buttons, each with an icon in `leading`. One that deletes comes last. */
export const ActionMenuElement = define<ActionMenuProps>(
  "kd-action-menu",
  { label: "" },
  ({ label }, slot) =>
    h(
      "details",
      { class: actionMenuClass },
      h("summary", {
        class: "kd-action-menu__toggle",
        "aria-label": label,
        title: label,
      }),
      h("div", { class: "kd-action-menu__list" }, ...slot()),
    ),
  (host) =>
    dismissDisclosure(host.querySelector<HTMLDetailsElement>("details")!, {
      closeOnAction: true,
    }),
  { patch: true },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-action-menu": InstanceType<typeof ActionMenuElement>;
  }
}
