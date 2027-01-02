import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { createStaticVNode } from "vue";
import { bin, mail } from "../../../stories/icons.js";
import IconButton from "../src/IconButton.vue";

const meta = {
  title: "Primitives/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: { label: "Delete entry 3" },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Secondary: Story = {
  args: { default: () => createStaticVNode(bin, 1) },
};
export const Quiet: Story = {
  args: { variant: "quiet", default: () => createStaticVNode(bin, 1) },
};
export const Disabled: Story = {
  args: { disabled: true, default: () => createStaticVNode(bin, 1) },
};
export const AsLink: Story = {
  args: {
    label: "Write an email",
    href: "mailto:mail@example.com",
    default: () => createStaticVNode(mail, 1),
  },
};
