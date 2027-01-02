export interface PanelProps {
  /** `success` is for a fact or a state that is fine, `accent` for everything else. */
  variant?: "accent" | "success";
}

export const panelClass = ({ variant = "accent" }: PanelProps): string =>
  `kd-panel kd-panel--${variant}`;
