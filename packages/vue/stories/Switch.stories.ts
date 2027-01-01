import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { views } from "../../../stories/switch.js";
import Switch from "../src/Switch.vue";

const meta = {
  title: "Patterns/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: { label: "View", options: views, value: "list" },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dropdown: Story = { args: { variant: "dropdown" } };
export const Minimal: Story = { args: { minimal: true } };
export const MinimalDropdown: Story = {
  args: { variant: "dropdown", minimal: true },
};
