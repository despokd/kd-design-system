import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { bin, plus, upload } from "../../../stories/icons.js";
import type { ActionMenuProps } from "../src/shared.js";

type Args = ActionMenuProps & { "default-slot": string };

const action = (icon: string, text: string, variant = "secondary") =>
  `<kd-button full-width variant="${variant}"><span slot="leading">${icon}</span>${text}</kd-button>`;

const meta = {
  title: "Patterns/ActionMenu",
  component: "kd-action-menu",
  tags: ["autodocs"],
  args: {
    label: "Manage entries",
    "default-slot":
      action(plus, "Add entry") +
      action(upload, "Import entries") +
      action(bin, "Delete all entries", "danger"),
  },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
