export interface SwitchOption {
  value: string;
  label: string;
  /** Language code of `label`, when it differs from the page. */
  lang?: string;
}

export interface SwitchLook {
  /** `inline` shows all options in a row, `dropdown` only the chosen one and the others on demand. */
  variant?: "inline" | "dropdown";
  /** Hides the label and the frame, for narrow places such as a minimal AppHeader. The label stays for screen readers. */
  minimal?: boolean;
}

export interface SwitchProps extends SwitchLook {
  /** Names what the options are about. */
  label: string;
  /** At least two. The choice takes effect at once. */
  options: SwitchOption[];
}

export const switchClass = ({
  variant = "inline",
  minimal,
}: SwitchLook): string =>
  `kd-switch kd-switch--${variant}${minimal ? " kd-switch--minimal" : ""}`;
