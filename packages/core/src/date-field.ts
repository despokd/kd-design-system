export interface DateFieldLabels {
  day: string;
  month: string;
  year: string;
  /** Shown when day, month or a required year is missing. */
  incomplete: string;
  /** Shown for a date such as 31 February. */
  invalid: string;
  /** Shown for a date before `min` or after `max`. */
  range: string;
}

export interface DateFieldProps {
  /** Names the date. */
  label: string;
  /** The year may stay empty. The value then is `--MM-DD`. */
  yearOptional?: boolean;
  /** First allowed date, as `YYYY-MM-DD`. Dates without a year always fit. */
  min?: string;
  /** Last allowed date, as `YYYY-MM-DD`. */
  max?: string;
  /** Something about the date, such as an age. */
  hint?: string;
  /** Texts for translation. */
  labels?: DateFieldLabels;
  /** Name of the value in a form. */
  name?: string;
}

export const dateFieldLabels: DateFieldLabels = {
  day: "Day",
  month: "Month",
  year: "Year",
  incomplete: "The date is not complete.",
  invalid: "This date does not exist.",
  range: "This date is too early or too late.",
};

export interface DateParts {
  day: string;
  month: string;
  year: string;
}

export const dateParts = ["day", "month", "year"] as const;

/** Reads `YYYY-MM-DD`, or `--MM-DD` for a date without a year. */
export function parseDate(value = ""): DateParts {
  const match = /^(\d{4}|-)-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return { day: "", month: "", year: "" };
  const [, year, month, day] = match as unknown as string[];
  return { day: day!, month: month!, year: year === "-" ? "" : year! };
}

/** The value for what was typed, or which of the labels says what is wrong with it. */
export function readDate(
  { day, month, year }: DateParts,
  { yearOptional, min, max }: Partial<DateFieldProps> = {},
): { value: string; problem?: "incomplete" | "invalid" | "range" } {
  const [d, m, y] = [day, month, year].map((part) => part.trim()) as [
    string,
    string,
    string,
  ];
  if (!d && !m && !y) return { value: "" };
  if (!d || !m || (!y && !yearOptional))
    return { value: "", problem: "incomplete" };

  // Without a year, 29 February has to be possible
  const date = new Date(Date.UTC(2000, Number(m) - 1, Number(d)));
  if (y) date.setUTCFullYear(Number(y), Number(m) - 1, Number(d));
  const exists =
    /^\d{1,2}$/.test(d) &&
    /^\d{1,2}$/.test(m) &&
    /^(\d{4})?$/.test(y) &&
    date.getUTCDate() === Number(d) &&
    date.getUTCMonth() === Number(m) - 1;
  if (!exists) return { value: "", problem: "invalid" };

  const value = `${y || "-"}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  if (y && ((min && value < min) || (max && value > max)))
    return { value: "", problem: "range" };
  return { value };
}

/** Keeps a form from being sent while the date is wrong. */
export function setDateValidity(root: Element, message = ""): void {
  root
    .querySelector<HTMLInputElement>("input:not([type=hidden])")
    ?.setCustomValidity(message);
}
