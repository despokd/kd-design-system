export type ButtonVariant = "primary" | "secondary" | "quiet" | "danger";
export type ButtonSize = "medium" | "large";

export interface ButtonProps {
  /**
   * `primary` is the main action, once per view or section. `secondary` stands
   * next to it. `quiet` is for minor actions such as cancelling. `danger`
   * deletes something or cannot be undone; ask for confirmation first.
   */
  variant?: ButtonVariant;
  /**
   * `large` is for the single most important action of a page.
   */
  size?: ButtonSize;
  /**
   * As wide as its container, with the label in the middle and `leading` at the
   * edge. For a list of equal choices below each other.
   */
  fullWidth?: boolean;
  /** Renders a link that looks like a button. `type` and `disabled` do not apply to links. */
  href?: string;
  type?: "button" | "submit" | "reset";
  /**
   * A disabled button cannot receive focus. Show the reason as text next to it.
   */
  disabled?: boolean;
}

export function buttonClass({
  variant = "primary",
  size = "medium",
  fullWidth = false,
}: Pick<ButtonProps, "variant" | "size" | "fullWidth">): string {
  const classes = ["kd-button", `kd-button--${variant}`];
  if (size !== "medium") classes.push(`kd-button--${size}`);
  if (fullWidth) classes.push("kd-button--full-width");
  return classes.join(" ");
}
