import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { topics } from "../../../stories/filter-group.js";
import FilterGroup from "../src/FilterGroup.vue";

const meta = {
  title: "Patterns/FilterGroup",
  component: FilterGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof FilterGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Filter by topic",
    options: topics,
    unit: "entries",
    value: "",
  },
};
