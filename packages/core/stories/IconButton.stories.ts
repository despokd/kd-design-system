import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { bin, mail } from "../../../stories/icons.js";
import type { IconButtonProps } from "../src/shared.js";

type Args = IconButtonProps & { "default-slot"?: string };

const meta = {
  title: "Primitives/IconButton",
  component: "kd-icon-button",
  tags: ["autodocs"],
  args: { label: "Delete entry 3" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Secondary: Story = { args: { "default-slot": bin } };
export const Quiet: Story = { args: { variant: "quiet", "default-slot": bin } };
export const Disabled: Story = {
  args: { disabled: true, "default-slot": bin },
};
export const AsLink: Story = {
  args: {
    label: "Write an email",
    href: "mailto:mail@example.com",
    "default-slot": mail,
  },
};
