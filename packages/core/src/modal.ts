export interface ModalProps {
  /** Title of the dialog, also read by screen readers when it opens. */
  heading: string;
  /** `medium` is for a question or a short form. `large` is for long text and forms, and fills a narrow window. */
  size?: "medium" | "large";
  /** Names the close button, for translation. */
  closeLabel?: string;
}

export const modalCloseLabel = "Close";

export const modalClass = ({ size = "medium" }: Partial<ModalProps>): string =>
  `kd-modal kd-modal--${size}`;

/** Opens or closes the dialog. The browser moves the focus in and back again. */
export function syncModal(dialog: HTMLDialogElement, open: boolean): void {
  if (open === dialog.open) return;
  if (open) dialog.showModal();
  else dialog.close();
}

/**
 * Calls `dismiss` when the visitor presses Escape or beside the dialog. It
 * stays open until `isOpen` says otherwise, so a site can ask first. Returns
 * how to stop.
 */
export function dismissModal(
  dialog: HTMLDialogElement,
  isOpen: () => boolean,
  dismiss: () => void,
): () => void {
  let pressedBeside = false;
  // The content covers the whole dialog, so the dialog itself is its backdrop
  const onPress = (event: Event) => {
    pressedBeside = event.target === dialog;
  };
  const onClick = (event: Event) => {
    if (pressedBeside && event.target === dialog) dismiss();
  };
  // A file input inside also sends `cancel`
  const onCancel = (event: Event) => {
    if (event.target !== dialog) return;
    event.preventDefault();
    dismiss();
  };
  // Browsers let a page refuse only once, then they close the dialog. It opens
  // again before the site answers, so a question of the site lands on top.
  const onClose = (event: Event) => {
    if (event.target !== dialog || dialog.open || !isOpen()) return;
    syncModal(dialog, true);
    dismiss();
  };
  dialog.addEventListener("pointerdown", onPress);
  dialog.addEventListener("click", onClick);
  dialog.addEventListener("cancel", onCancel);
  dialog.addEventListener("close", onClose);
  return () => {
    dialog.removeEventListener("pointerdown", onPress);
    dialog.removeEventListener("click", onClick);
    dialog.removeEventListener("cancel", onCancel);
    dialog.removeEventListener("close", onClose);
  };
}
