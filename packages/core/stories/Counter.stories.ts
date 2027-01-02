import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { CounterProps } from "../src/shared.js";

type Args = CounterProps;

const meta = {
  title: "Patterns/Counter",
  component: "kd-counter",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: { value: 1736, label: "days since the first release" },
};
export const AllDigits: Story = {
  args: { value: 1234567890, label: "every digit once" },
};
