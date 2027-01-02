export interface LoadingProps {
  /** Says what is loading. Seen and read out by screen readers. */
  label?: string;
  /** `small` fits next to a button or into a line of a form. */
  size?: "small" | "medium";
}

export const loadingLabel = "Loading";

/** Cells of the display, which light up one after the other. */
export const loadingCells = [0, 1, 2, 3, 4, 5, 6, 7];

export const loadingClass = ({ size = "medium" }: LoadingProps): string =>
  size === "small" ? "kd-loading kd-loading--small" : "kd-loading";
