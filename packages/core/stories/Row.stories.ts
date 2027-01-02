import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { bin } from "../../../stories/icons.js";
import type { RowProps } from "../src/shared.js";

type Args = RowProps & {
  "default-slot"?: string;
  "title-slot": string;
  "media-slot"?: string;
  "meta-slot"?: string;
  "actions-slot"?: string;
};

const meta = {
  title: "Patterns/Row",
  component: "kd-row",
  tags: ["autodocs"],
  args: { level: 2, "title-slot": "Entry 3" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: {
    "media-slot": '<kd-avatar initials="E3" alt="" size="small"></kd-avatar>',
    "meta-slot": "Changed yesterday",
    "default-slot": "<span>12 pages</span><span>Draft</span>",
    "actions-slot": `<kd-icon-button variant="quiet" label="Delete entry 3">${bin}</kd-icon-button>`,
  },
};
export const TitleOnly: Story = {};
