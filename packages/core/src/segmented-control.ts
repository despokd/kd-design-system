export interface SegmentedControlOption {
  value: string;
  /** What the option shows. Keep it short. */
  label: string;
  /** The full name when `label` is an abbreviation. Screen readers read it after the label, the mouse gets it as a tooltip. */
  description?: string;
  /** Language code of `label` and `description`, when it differs from the page. */
  lang?: string;
}

export interface SegmentedControlProps {
  /** Names the group of options. */
  label: string;
  /** Two to five options. The choice takes effect at once. */
  options: SegmentedControlOption[];
  /** Hides the label and the frame, for narrow places such as a minimal AppHeader. The label stays for screen readers. */
  minimal?: boolean;
}

export const segmentedControlClass = ({
  minimal,
}: {
  minimal?: boolean;
}): string =>
  minimal
    ? "kd-segmented-control kd-segmented-control--minimal"
    : "kd-segmented-control";
