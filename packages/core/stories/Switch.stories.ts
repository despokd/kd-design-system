import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { languageLinks, views } from "../../../stories/switch.js";
import type { SwitchProps } from "../src/shared.js";

type Args = SwitchProps & { value?: string };

const meta = {
  title: "Patterns/Switch",
  component: "kd-switch",
  tags: ["autodocs"],
  args: { label: "View", options: views, value: "list" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const Dropdown: Story = { args: { variant: "dropdown" } };
export const Minimal: Story = { args: { minimal: true } };
export const MinimalDropdown: Story = {
  args: { variant: "dropdown", minimal: true },
};
export const HideLabel: Story = { args: { hideLabel: true } };
export const Links: Story = {
  args: { label: "Language", options: languageLinks, value: "en" },
};
