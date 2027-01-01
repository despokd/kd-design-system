export type ButtonVariant = "primary" | "secondary" | "quiet" | "danger";
export type ButtonSize = "medium" | "large";

export interface ButtonProps {
  /**
   * `primary` is the main action, once per view or section. `secondary` stands
   * next to it. `quiet` is for minor actions such as cancelling. `danger`
   * deletes something or cannot be undone; ask for confirmation first.
   * @default "primary"
   */
  variant?: ButtonVariant;
  /**
   * `large` is for the single most important action of a page.
   * @default "medium"
   */
  size?: ButtonSize;
  /** Renders a link that looks like a button. `type` and `disabled` do not apply to links. */
  href?: string;
  /** @default "button" */
  type?: "button" | "submit" | "reset";
  /**
   * A disabled button cannot receive focus. Show the reason as text next to it.
   * @default false
   */
  disabled?: boolean;
}

export function buttonClass({
  variant = "primary",
  size = "medium",
}: Pick<ButtonProps, "variant" | "size">): string {
  const classes = ["kd-button", `kd-button--${variant}`];
  if (size !== "medium") classes.push(`kd-button--${size}`);
  return classes.join(" ");
}
