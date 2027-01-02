/**
 * Closes a `details` that lies over the page: Escape, a press outside and
 * leaving it with the keyboard. With `closeOnAction` a button or link inside
 * closes it too, before its own click handler runs, so that a dialog opened
 * there can return the focus to the `summary`. Returns how to stop.
 */
export function dismissDisclosure(
  details: HTMLDetailsElement,
  { closeOnAction = false } = {},
): () => void {
  const page = details.ownerDocument;
  const close = (focus: boolean) => {
    if (!details.open) return;
    details.open = false;
    if (focus) details.querySelector("summary")?.focus();
  };
  const outside = (target: EventTarget | null) =>
    target instanceof Node && !details.contains(target);

  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !details.open) return;
    // Otherwise a dialog around it closes as well
    event.preventDefault();
    event.stopPropagation();
    close(true);
  };
  const onPress = (event: Event) => {
    if (outside(event.target)) close(false);
  };
  const onLeave = (event: FocusEvent) => {
    if (outside(event.relatedTarget)) close(false);
  };
  const onClick = (event: Event) => {
    if (
      closeOnAction &&
      event.target instanceof Element &&
      event.target.closest("button, a")
    )
      close(true);
  };

  details.addEventListener("keydown", onKey);
  details.addEventListener("focusout", onLeave);
  details.addEventListener("click", onClick, true);
  page.addEventListener("pointerdown", onPress);
  return () => {
    details.removeEventListener("keydown", onKey);
    details.removeEventListener("focusout", onLeave);
    details.removeEventListener("click", onClick, true);
    page.removeEventListener("pointerdown", onPress);
  };
}
