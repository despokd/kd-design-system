import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import Button from "../src/Button.vue";
import EmptyState from "../src/EmptyState.vue";

const meta = {
  title: "Patterns/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { heading: "0 results", default: "No entry matches this filter." },
};
export const WithActions: Story = {
  args: {
    heading: "No entries yet",
    default: "Create one, or import a file.",
    actions: () => h(Button, { href: "#next" }, () => "Create an entry"),
  },
};
export const HeadingOnly: Story = { args: { heading: "0 results" } };
