export interface SwitchOption {
  value: string;
  label: string;
  /** Language code of `label`, when it differs from the page. */
  lang?: string;
  /** What a short label stands for, such as "Deutsch" for "DE". Heard after the label and shown on hover. Only with `inline`. */
  hint?: string;
  /** Makes the option a link, for a choice that is part of the address. Set it on all options or on none, and only with `inline`. */
  href?: string;
}

export interface SwitchLook {
  /** `inline` shows all options in a row, `dropdown` only the chosen one and the others on demand. */
  variant?: "inline" | "dropdown";
  /** Hides the label and the frame, for narrow places such as a minimal AppHeader. The label stays for screen readers. */
  minimal?: boolean;
  /** Hides only the label, where the options explain themselves. It stays for screen readers. */
  hideLabel?: boolean;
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
  hideLabel,
}: SwitchLook): string =>
  `kd-switch kd-switch--${variant}${minimal ? " kd-switch--minimal" : ""}${hideLabel ? " kd-switch--hide-label" : ""}`;

/** Options with an address are links, and need no JavaScript. */
export const isLinkSwitch = ({
  options,
  variant,
}: Pick<SwitchProps, "options" | "variant">): boolean =>
  variant !== "dropdown" && options.some(({ href }) => href !== undefined);
