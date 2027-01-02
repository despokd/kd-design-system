import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Panel from "../src/Panel.vue";

const meta = {
  title: "Patterns/Panel",
  component: Panel,
  tags: ["autodocs"],
} satisfies Meta<typeof Panel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { default: "The frame holds what matters most in this place." },
};
export const Success: Story = {
  args: { variant: "success", default: "Everything is up and running." },
};
