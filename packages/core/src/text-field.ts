export interface TextFieldProps {
  /** Always visible above the field. */
  label: string;
  /** Helps to fill in the field, such as the expected format. */
  hint?: string;
  /** What is wrong and how to correct it. Takes the place of `hint` and marks the field as invalid. */
  error?: string;
  /** For text of several lines. The field grows with its content. */
  multiline?: boolean;
}

export const textFieldClass = "kd-text-field";
