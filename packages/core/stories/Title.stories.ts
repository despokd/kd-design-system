import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { TitleProps } from "../src/shared.js";

type Args = TitleProps & { "default-slot": string };

const meta = {
  title: "Primitives/Title",
  component: "kd-title",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Medium: Story = { args: { "default-slot": "Selected projects" } };
export const Small: Story = {
  args: { level: 3, size: "small", "default-slot": "Contact" },
};
export const Large: Story = {
  args: { level: 1, size: "large", "default-slot": "Alex Example" },
};
export const LongText: Story = {
  args: {
    level: 1,
    "default-slot": "Datenschutzerkl\u00e4rung und Nutzungsbedingungen",
  },
};
export const Section: Story = {
  args: { size: "section", "default-slot": "Articles" },
};
