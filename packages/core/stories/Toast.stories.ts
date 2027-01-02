import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { ToastProps } from "../src/shared.js";

type Args = ToastProps & { open?: boolean };

const meta = {
  title: "Patterns/Toast",
  component: "kd-toast",
  tags: ["autodocs"],
  args: { message: "Entry 3 saved", open: true, duration: 0 },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const ClosesByItself: Story = { args: { duration: 1000 } };
export const LongText: Story = {
  args: {
    message:
      "The entry “Donaudampfschifffahrtsgesellschaft” and its 12 attachments were saved",
  },
};
