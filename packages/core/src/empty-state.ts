export interface EmptyStateProps {
  /** Says what is missing, in few words: "0 results". */
  heading: string;
  /** Level of the heading, so that it fits the outline of the page. Does not change its look. */
  level?: 2 | 3 | 4 | 5 | 6;
}
