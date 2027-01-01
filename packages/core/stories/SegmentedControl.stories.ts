import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { languages, views } from "../../../stories/segmented-control.js";
import type { SegmentedControlProps } from "../src/shared.js";

type Args = SegmentedControlProps & { value?: string };

const meta = {
  title: "Patterns/SegmentedControl",
  component: "kd-segmented-control",
  tags: ["autodocs"],
  args: { label: "View", options: views, value: "list" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const Abbreviated: Story = {
  args: { label: "Language", options: languages, value: "en" },
};
export const Minimal: Story = {
  args: { label: "Language", options: languages, value: "en", minimal: true },
};
