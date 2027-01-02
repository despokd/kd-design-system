import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { LoadingProps } from "../src/shared.js";

const meta = {
  title: "Primitives/Loading",
  component: "kd-loading",
  tags: ["autodocs"],
} satisfies Meta<LoadingProps>;

export default meta;

type Story = StoryObj<LoadingProps>;

export const Default: Story = {};
export const Small: Story = { args: { size: "small", label: "Sending" } };
