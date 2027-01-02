import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Loading from "../src/Loading.vue";

const meta = {
  title: "Primitives/Loading",
  component: Loading,
  tags: ["autodocs"],
} satisfies Meta<typeof Loading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "small", label: "Sending" } };
