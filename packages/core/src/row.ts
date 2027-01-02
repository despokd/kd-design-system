export interface RowProps {
  /** Makes the title a heading of this level. */
  level?: 2 | 3 | 4 | 5 | 6;
}

export const rowClass = "kd-row";

export const rowTitleTag = ({ level }: RowProps): string =>
  level ? `h${level}` : "div";
