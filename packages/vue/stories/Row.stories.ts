import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { createStaticVNode, h } from "vue";
import { bin } from "../../../stories/icons.js";
import Avatar from "../src/Avatar.vue";
import IconButton from "../src/IconButton.vue";
import Row from "../src/Row.vue";

const meta = {
  title: "Patterns/Row",
  component: Row,
  tags: ["autodocs"],
  args: { level: 2, title: "Entry 3" },
} satisfies Meta<typeof Row>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    media: () => h(Avatar, { initials: "E3", alt: "", size: "small" }),
    meta: "Changed yesterday",
    default: () => [h("span", "12 pages"), h("span", "Draft")],
    actions: () =>
      h(IconButton, { variant: "quiet", label: "Delete entry 3" }, () =>
        createStaticVNode(bin, 1),
      ),
  },
};
export const TitleOnly: Story = {};
