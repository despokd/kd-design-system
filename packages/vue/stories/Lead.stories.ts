import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Lead from "../src/Lead.vue";

const meta = {
  title: "Primitives/Lead",
  component: Lead,
  tags: ["autodocs"],
  args: { default: "Builds small things for the web." },
} satisfies Meta<typeof Lead>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithLeading: Story = { args: { leading: "★" } };
export const LongText: Story = {
  args: {
    leading: "★",
    default:
      "A statement that is longer than it should be, to see how the text wraps next to the sign and keeps its place on a narrow screen.",
  },
};
