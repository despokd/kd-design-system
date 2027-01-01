import type { Meta, StoryObj } from "@storybook/web-components-vite";

interface Args {
  "default-slot"?: string;
  "leading-slot"?: string;
}

const meta = {
  title: "Primitives/Lead",
  component: "kd-lead",
  tags: ["autodocs"],
  args: { "default-slot": "Builds small things for the web." },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const WithLeading: Story = { args: { "leading-slot": "★" } };
export const LongText: Story = {
  args: {
    "leading-slot": "★",
    "default-slot":
      "A statement that is longer than it should be, to see how the text wraps next to the sign and keeps its place on a narrow screen.",
  },
};
