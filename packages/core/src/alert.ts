export interface AlertProps {
  /** `notice` points something out, `danger` reports an error. */
  variant?: "notice" | "danger";
  /** For a message that appears while the page is open: screen readers read it out, `danger` at once, `notice` after what they are saying. Leave it out for text that is always there. */
  announce?: boolean;
}

export const alertClass = ({ variant = "notice" }: AlertProps): string =>
  `kd-alert kd-alert--${variant}`;

export const alertRole = ({
  variant,
  announce,
}: AlertProps): "alert" | "status" | undefined =>
  announce ? (variant === "danger" ? "alert" : "status") : undefined;
