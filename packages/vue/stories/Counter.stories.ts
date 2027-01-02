import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Counter from "../src/Counter.vue";

const meta = {
  title: "Patterns/Counter",
  component: Counter,
  tags: ["autodocs"],
} satisfies Meta<typeof Counter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: 1736, label: "days since the first release" },
};
export const AllDigits: Story = {
  args: { value: 1234567890, label: "every digit once" },
};
