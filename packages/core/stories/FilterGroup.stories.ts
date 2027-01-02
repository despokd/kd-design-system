import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { topics } from "../../../stories/filter-group.js";
import type { FilterGroupProps } from "../src/shared.js";

type Args = FilterGroupProps & { value?: string };

const meta = {
  title: "Patterns/FilterGroup",
  component: "kd-filter-group",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: {
    label: "Filter by topic",
    options: topics,
    unit: "entries",
    value: "",
  },
};
