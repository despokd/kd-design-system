import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Tag from "../src/Tag.vue";

const meta = {
  title: "Primitives/Tag",
  component: Tag,
  tags: ["autodocs"],
  args: { default: "2 to 8 people" },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Strong: Story = { args: { strong: true, default: "Recommended" } };
export const LongText: Story = {
  args: {
    default:
      "A tag that is much longer than usual and needs several lines on a phone",
  },
};
