import type { SwitchOption } from "./switch.js";

export interface MultiSelectProps {
  /** Names what the options are about. */
  label: string;
  /** For one of a few options, use Switch. */
  options: SwitchOption[];
  /** Shown while nothing is selected. */
  emptyLabel?: string;
  /** Name of the checkboxes in a form. */
  name?: string;
}

export const multiSelectEmptyLabel = "Nothing selected";

/** The labels of the selected options, in the order of the options. */
export const multiSelectSummary = (
  options: SwitchOption[],
  value: string[],
  emptyLabel: string = multiSelectEmptyLabel,
): string =>
  options
    .filter((option) => value.includes(option.value))
    .map((option) => option.label)
    .join(", ") || emptyLabel;

/** `value` with one option added or removed. Values without an option stay. */
export const toggleOption = (
  value: string[],
  option: string,
  checked: boolean,
): string[] =>
  checked
    ? [...value.filter((entry) => entry !== option), option]
    : value.filter((entry) => entry !== option);
