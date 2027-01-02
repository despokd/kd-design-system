import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { kinds } from "../../../stories/fields.js";
import MultiSelect from "../src/MultiSelect.vue";

const meta = {
  title: "Patterns/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  args: { label: "Kind", options: kinds, value: ["main", "work"] },
} satisfies Meta<typeof MultiSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: [] } };
