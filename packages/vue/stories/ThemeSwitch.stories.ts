import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ThemeSwitch from "../src/ThemeSwitch.vue";

const meta = {
  title: "Patterns/ThemeSwitch",
  component: ThemeSwitch,
  tags: ["autodocs"],
} satisfies Meta<typeof ThemeSwitch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dropdown: Story = { args: { variant: "dropdown" } };
export const Minimal: Story = { args: { minimal: true } };
export const MinimalDropdown: Story = {
  args: { variant: "dropdown", minimal: true },
};
export const Translated: Story = {
  args: {
    label: "Farbschema",
    labels: { system: "System", dark: "Dunkel", light: "Hell" },
  },
};
