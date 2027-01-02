import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { TagProps } from "../src/shared.js";

type Args = TagProps & { "default-slot"?: string };

const meta = {
  title: "Primitives/Tag",
  component: "kd-tag",
  tags: ["autodocs"],
  args: { "default-slot": "2 to 8 people" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const Strong: Story = {
  args: { strong: true, "default-slot": "Recommended" },
};
export const LongText: Story = {
  args: {
    "default-slot":
      "A tag that is much longer than usual and needs several lines on a phone",
  },
};
