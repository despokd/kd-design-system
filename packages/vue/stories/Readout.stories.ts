import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Readout from "../src/Readout.vue";

const meta = {
  title: "Primitives/Readout",
  component: Readout,
  tags: ["autodocs"],
  args: { label: "Motto", default: "Builds small things for the web." },
} satisfies Meta<typeof Readout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutLabel: Story = { args: { label: undefined } };
export const WithLeading: Story = { args: { leading: "★" } };
export const LongText: Story = {
  args: {
    leading: "★",
    default:
      "A statement that is longer than it should be, to see how the text wraps next to the sign and keeps its place on a narrow screen.",
  },
};
