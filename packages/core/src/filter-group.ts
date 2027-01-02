export interface FilterOption {
  value: string;
  label: string;
  /** How many entries the option leaves. */
  count: number;
  /** For the one option that shows everything: a large number instead of a bar. */
  all?: boolean;
}

export interface FilterGroupProps {
  /** Names what is filtered: "Filter by topic". */
  label: string;
  /** One of them is always chosen. The choice takes effect at once. */
  options: FilterOption[];
  /** What the numbers count, for screen readers: "entries". */
  unit?: string;
}
