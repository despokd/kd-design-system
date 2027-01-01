import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { ThemeSwitchProps } from "../src/shared.js";

const meta = {
  title: "Patterns/ThemeSwitch",
  component: "kd-theme-switch",
  tags: ["autodocs"],
} satisfies Meta<ThemeSwitchProps>;

export default meta;

type Story = StoryObj<ThemeSwitchProps>;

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
