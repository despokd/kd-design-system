export interface IconButtonProps {
  /** Says what the button does and to what, such as "Delete entry 3". Read by screen readers and shown as a tooltip. */
  label: string;
  /** `secondary` has a frame. `quiet` has none, for actions that repeat in a list. */
  variant?: "secondary" | "quiet";
  /** Renders a link that looks like a button. `type` and `disabled` do not apply to links. */
  href?: string;
  type?: "button" | "submit" | "reset";
  /** A disabled button cannot receive focus. Show the reason as text next to it. */
  disabled?: boolean;
}

export const iconButtonClass = ({
  variant = "secondary",
}: Partial<IconButtonProps>): string =>
  `kd-icon-button kd-icon-button--${variant}`;
