import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Link from "../src/Link.vue";

const meta = {
  title: "Primitives/Link",
  component: Link,
  tags: ["autodocs"],
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { href: "#projects", default: "All projects" },
};
export const NewTab: Story = {
  args: {
    href: "https://example.com",
    target: "_blank",
    default: "Source code",
  },
};
export const Standalone: Story = {
  args: { href: "#imprint", standalone: true, default: "Imprint" },
};
export const Current: Story = {
  args: {
    href: "#imprint",
    standalone: true,
    current: true,
    default: "Imprint",
  },
};
export const Plain: Story = {
  args: {
    href: "#articles",
    standalone: true,
    plain: true,
    default: "Articles",
  },
};
