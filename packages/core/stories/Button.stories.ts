import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { ButtonProps } from "../src/shared.js";

/** Storybook fills slots from args that end in `-slot`. */
type Args = ButtonProps & { "leading-slot"?: string; "default-slot": string };

const meta = {
  title: "Primitives/Button",
  component: "kd-button",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Primary: Story = {
  args: { variant: "primary", "default-slot": "Send message" },
};
export const Secondary: Story = {
  args: { variant: "secondary", "default-slot": "Copy code" },
};
export const Quiet: Story = {
  args: { variant: "quiet", "default-slot": "Show details" },
};
export const Danger: Story = {
  args: { variant: "danger", "default-slot": "Delete entry" },
};
export const Large: Story = {
  args: { size: "large", "default-slot": "Start game" },
};
export const Disabled: Story = {
  args: { disabled: true, "default-slot": "Save changes" },
};
export const WithLeading: Story = {
  args: {
    variant: "secondary",
    "leading-slot": "01",
    "default-slot": "Open project",
  },
};
export const FullWidth: Story = {
  args: {
    variant: "secondary",
    size: "large",
    fullWidth: true,
    "leading-slot": "01",
    "default-slot": "Open project",
  },
};
export const AsLink: Story = {
  args: {
    variant: "secondary",
    href: "#projects",
    "default-slot": "View projects",
  },
};
export const LongText: Story = {
  args: {
    "default-slot":
      "Send this unusually long message to everyone who is on the list right now",
  },
};
