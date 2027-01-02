import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { EmptyStateProps } from "../src/shared.js";

type Args = EmptyStateProps & { [slot: `${string}-slot`]: string };

const meta = {
  title: "Patterns/EmptyState",
  component: "kd-empty-state",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: {
    heading: "0 results",
    "default-slot": "No entry matches this filter.",
  },
};
export const WithActions: Story = {
  args: {
    heading: "No entries yet",
    "default-slot": "Create one, or import a file.",
    "actions-slot": '<kd-button href="#next">Create an entry</kd-button>',
  },
};
export const HeadingOnly: Story = { args: { heading: "0 results" } };
