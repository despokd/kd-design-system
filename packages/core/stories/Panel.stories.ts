import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { PanelProps } from "../src/shared.js";

type Args = PanelProps & { [slot: `${string}-slot`]: string };

const meta = {
  title: "Patterns/Panel",
  component: "kd-panel",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: { "default-slot": "The frame holds what matters most in this place." },
};
export const Success: Story = {
  args: { variant: "success", "default-slot": "Everything is up and running." },
};
