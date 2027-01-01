import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { languages, views } from "../../../stories/segmented-control.js";
import SegmentedControl from "../src/SegmentedControl.vue";

const meta = {
  title: "Patterns/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  args: { label: "View", options: views, value: "list" },
} satisfies Meta<typeof SegmentedControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Abbreviated: Story = {
  args: { label: "Language", options: languages, value: "en" },
};
export const Minimal: Story = {
  args: { label: "Language", options: languages, value: "en", minimal: true },
};
