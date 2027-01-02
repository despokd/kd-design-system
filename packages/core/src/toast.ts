export interface ToastProps {
  /** What has happened, in a few words. Something that needs an answer belongs in a Modal, a lasting problem in an Alert. */
  message: string;
  /** Milliseconds until it closes by itself. It waits while the pointer or the focus is on it. With `0` it stays, as it has to when it offers an action. */
  duration?: number;
  /** Names the close button, for translation. */
  closeLabel?: string;
}

export const toastDuration = 6000;
export const toastCloseLabel = "Close";

/** Starts the time of a message that has just appeared. Returns how to end it. */
export function runToast(
  toast: HTMLElement,
  duration: number,
  close: () => void,
): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let previous: EventTarget | null = null;
  const wait = () => {
    if (duration > 0)
      timer = setTimeout(
        () => (toast.matches(":hover, :focus-within") ? wait() : close()),
        duration,
      );
  };
  const onFocus = ({ relatedTarget }: FocusEvent) => {
    if (relatedTarget instanceof Node && !toast.contains(relatedTarget))
      previous = relatedTarget;
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") close();
  };
  toast.addEventListener("focusin", onFocus);
  toast.addEventListener("keydown", onKey);
  wait();
  return () => {
    clearTimeout(timer);
    toast.removeEventListener("focusin", onFocus);
    toast.removeEventListener("keydown", onKey);
    // The focus would be lost together with the close button
    if (
      toast.contains(toast.ownerDocument.activeElement) &&
      previous instanceof HTMLElement
    )
      previous.focus();
  };
}
