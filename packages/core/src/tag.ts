export interface TagProps {
  /** Filled, for the few that matter most in a list of tags. */
  strong?: boolean;
}

export const tagClass = ({ strong }: TagProps): string =>
  strong ? "kd-tag kd-tag--strong" : "kd-tag";
