export interface TitleProps {
  /** Heading level for the outline of the page, independent of the size. One `1` per page, no level skipped. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** `large` is for the one title that carries the page, `section` for its sections and for the pages below it. */
  size?: "small" | "section" | "medium" | "large";
}

export const titleClass = ({ size = "medium" }: TitleProps): string =>
  `kd-title kd-title--${size}`;
