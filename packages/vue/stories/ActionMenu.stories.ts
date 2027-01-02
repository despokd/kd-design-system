import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { createStaticVNode, h } from "vue";
import { bin, plus, upload } from "../../../stories/icons.js";
import ActionMenu from "../src/ActionMenu.vue";
import Button from "../src/Button.vue";

const action = (
  icon: string,
  text: string,
  variant: "secondary" | "danger" = "secondary",
) =>
  h(
    Button,
    { fullWidth: true, variant },
    { leading: () => createStaticVNode(icon, 1), default: () => text },
  );

const meta = {
  title: "Patterns/ActionMenu",
  component: ActionMenu,
  tags: ["autodocs"],
  args: {
    label: "Manage entries",
    default: () => [
      action(plus, "Add entry"),
      action(upload, "Import entries"),
      action(bin, "Delete all entries", "danger"),
    ],
  },
} satisfies Meta<typeof ActionMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
