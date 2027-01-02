import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Title from "../src/Title.vue";

const meta = {
  title: "Primitives/Title",
  component: Title,
  tags: ["autodocs"],
} satisfies Meta<typeof Title>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Medium: Story = { args: { default: "Selected projects" } };
export const Small: Story = {
  args: { level: 3, size: "small", default: "Contact" },
};
export const Large: Story = {
  args: { level: 1, size: "large", default: "Alex Example" },
};
export const LongText: Story = {
  args: {
    level: 1,
    default: "Datenschutzerkl\u00e4rung und Nutzungsbedingungen",
  },
};
export const Section: Story = {
  args: { size: "section", default: "Articles" },
};
