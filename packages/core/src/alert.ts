export type AlertVariant = "critical" | "warning" | "info" | "success";

export interface AlertProps {
  /** How serious the message is. Sets the colour and the sign in front. The message has to say it too, because not everyone can read the sign. */
  variant?: AlertVariant;
  /** What the sign means, read by screen readers, for translation. Defaults to "Alarm", "Warning", "Info" or "Success". */
  label?: string;
  /** For a message that appears while the page is open: screen readers read it out, `critical` at once, the others after what they are saying. Leave it out for text that is always there. */
  announce?: boolean;
}

export const alertLabels: Record<AlertVariant, string> = {
  critical: "Alarm",
  warning: "Warning",
  info: "Info",
  success: "Success",
};

export const alertClass = ({ variant = "info" }: AlertProps): string =>
  `kd-alert kd-alert--${variant}`;

export const alertRole = ({
  variant,
  announce,
}: AlertProps): "alert" | "status" | undefined =>
  announce ? (variant === "critical" ? "alert" : "status") : undefined;
