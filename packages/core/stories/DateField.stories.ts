import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { DateFieldProps } from "../src/shared.js";

type Args = DateFieldProps & { value?: string };

const meta = {
  title: "Patterns/DateField",
  component: "kd-date-field",
  tags: ["autodocs"],
  args: { label: "Start", value: "2024-03-14" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const YearOptional: Story = {
  args: { yearOptional: true, value: "--02-29", hint: "Every year" },
};
export const Limited: Story = {
  args: { min: "2024-01-01", max: "2024-12-31", hint: "In 2024" },
};
export const Empty: Story = { args: { value: "" } };
