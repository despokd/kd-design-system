export type ButtonVariant = "primary" | "secondary" | "quiet" | "danger";
export type ButtonSize = "medium" | "large";

export interface ButtonProps {
  /** `primary` for the main action, `danger` for actions that delete or cannot be undone. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders a link that looks like a button. `type` and `disabled` do not apply to links. */
  href?: string;
  type?: "button" | "submit" | "reset";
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
