import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { LinkProps } from "../src/shared.js";

type Args = LinkProps & { "default-slot": string };

const meta = {
  title: "Primitives/Link",
  component: "kd-link",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: { href: "#projects", "default-slot": "All projects" },
};
export const NewTab: Story = {
  args: {
    href: "https://example.com",
    target: "_blank",
    "default-slot": "Source code",
  },
};
export const Standalone: Story = {
  args: { href: "#imprint", standalone: true, "default-slot": "Imprint" },
};
export const Current: Story = {
  args: {
    href: "#imprint",
    standalone: true,
    current: true,
    "default-slot": "Imprint",
  },
};
export const Plain: Story = {
  args: {
    href: "#articles",
    standalone: true,
    plain: true,
    "default-slot": "Articles",
  },
};
