import "@despokd/kd-design-system/css/toast.css";
import {
  runToast,
  toastCloseLabel,
  toastDuration,
  type ToastProps,
} from "../toast.js";
import { define, h } from "./define.js";

interface OpenProps {
  /** Shows the message. The element has to be on the page before, so that screen readers notice it. Sends `close` when it has closed. */
  open?: boolean;
}

type Host = HTMLElement & ToastProps & OpenProps;

const running = new WeakMap<HTMLElement, { text: string; stop: () => void }>();

function stop(host: HTMLElement) {
  running.get(host)?.stop();
  running.delete(host);
}

/** @slot actions One Button at most, for something that is also possible elsewhere. */
export const ToastElement = define<ToastProps & OpenProps>(
  "kd-toast",
  {
    message: "",
    open: false,
    duration: toastDuration,
    closeLabel: toastCloseLabel,
  },
  ({ message, open, closeLabel = toastCloseLabel }, slot) =>
    h(
      "div",
      { class: "kd-toast", role: "status" },
      !!open &&
        h(
          "div",
          { class: "kd-toast__box" },
          h("p", { class: "kd-toast__text" }, message),
          ...slot("actions"),
          h("button", {
            class: "kd-toast__close",
            type: "button",
            "aria-label": closeLabel,
            title: closeLabel,
          }),
        ),
    ),
  (host) => {
    const onClick = (event: Event) => {
      if (!(event.target as Element).closest(".kd-toast__close")) return;
      close(host as Host);
    };
    host.addEventListener("click", onClick);
    return () => {
      host.removeEventListener("click", onClick);
      stop(host);
    };
  },
  {
    patch: true,
    rendered: (element) => {
      const host = element as Host;
      if (!host.open) return stop(host);
      if (running.get(host)?.text === host.message) return;
      stop(host);
      running.set(host, {
        text: host.message,
        stop: runToast(
          host.querySelector<HTMLElement>(".kd-toast")!,
          host.duration ?? toastDuration,
          () => close(host),
        ),
      });
    },
  },
);

function close(host: Host) {
  stop(host);
  host.open = false;
  host.dispatchEvent(new Event("close"));
}

declare global {
  interface HTMLElementTagNameMap {
    "kd-toast": InstanceType<typeof ToastElement>;
  }
}
