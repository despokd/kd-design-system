import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { ReadoutProps } from "../src/shared.js";

interface Args extends ReadoutProps {
  "default-slot"?: string;
  "leading-slot"?: string;
}

const meta = {
  title: "Primitives/Readout",
  component: "kd-readout",
  tags: ["autodocs"],
  args: { label: "Motto", "default-slot": "Builds small things for the web." },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const WithoutLabel: Story = { args: { label: undefined } };
export const WithLeading: Story = { args: { "leading-slot": "★" } };
export const LongText: Story = {
  args: {
    "leading-slot": "★",
    "default-slot":
      "A statement that is longer than it should be, to see how the text wraps next to the sign and keeps its place on a narrow screen.",
  },
};
