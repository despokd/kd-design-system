export interface CounterProps {
  /** A whole number from 0. */
  value: number;
  /** Says what is counted: "days in this role". */
  label: string;
}

export const counterDigits = (value: number): string[] => [...String(value)];
