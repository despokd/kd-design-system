import type { Meta, StoryObj } from "@storybook/vue3-vite";
import DateField from "../src/DateField.vue";

const meta = {
  title: "Patterns/DateField",
  component: DateField,
  tags: ["autodocs"],
  args: { label: "Start", value: "2024-03-14" },
} satisfies Meta<typeof DateField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const YearOptional: Story = {
  args: { yearOptional: true, value: "--02-29", hint: "Every year" },
};
export const Limited: Story = {
  args: { min: "2024-01-01", max: "2024-12-31", hint: "In 2024" },
};
export const Empty: Story = { args: { value: "" } };
