import "@despokd/kd-design-system/css/modal.css";
import {
  dismissModal,
  modalClass,
  modalCloseLabel,
  syncModal,
  type ModalProps,
} from "../modal.js";
import { define, h } from "./define.js";

interface OpenProps {
  /** Opens and closes the dialog. Sends `cancel` when the visitor wants to close it, which `preventDefault()` refuses, and `close` afterwards. */
  open?: boolean;
}

/**
 * @slot default The content. Long content scrolls inside the dialog.
 * @slot actions Buttons at the end, which stay visible. The main one comes last.
 */
export const ModalElement = define<ModalProps & OpenProps>(
  "kd-modal",
  {
    heading: "",
    open: false,
    size: "medium",
    closeLabel: modalCloseLabel,
  },
  ({ heading, size, closeLabel = modalCloseLabel }, slot, id) => {
    const actions = slot("actions");
    return h(
      "dialog",
      { class: modalClass({ size }), "aria-labelledby": `${id}-heading` },
      h(
        "div",
        { class: "kd-modal__head" },
        h("h2", { class: "kd-modal__heading", id: `${id}-heading` }, heading),
        h("button", {
          class: "kd-modal__close",
          type: "button",
          "aria-label": closeLabel,
          title: closeLabel,
        }),
      ),
      h("div", { class: "kd-modal__body" }, ...slot()),
      actions.length > 0 &&
        h("div", { class: "kd-modal__actions" }, ...actions),
    );
  },
  (host) => {
    const element = host as HTMLElement & OpenProps;
    const dialog = host.querySelector("dialog")!;
    const dismiss = () => {
      if (!host.dispatchEvent(new Event("cancel", { cancelable: true })))
        return;
      element.open = false;
      host.dispatchEvent(new Event("close"));
    };
    const onClick = (event: Event) => {
      const button = dialog.querySelector(":scope > * > .kd-modal__close");
      if (button?.contains(event.target as Node)) dismiss();
    };
    dialog.addEventListener("click", onClick);
    const stop = dismissModal(dialog, () => !!element.open, dismiss);
    return () => {
      dialog.removeEventListener("click", onClick);
      stop();
    };
  },
  {
    patch: true,
    rendered: (host) =>
      syncModal(
        host.querySelector("dialog")!,
        !!(host as HTMLElement & OpenProps).open,
      ),
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-modal": InstanceType<typeof ModalElement>;
  }
}
