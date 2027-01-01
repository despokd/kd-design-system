import type { Meta, StoryObj } from "@storybook/vue3-vite";
import LinkPage from "./LinkPage.vue";

const meta = {
  title: "Recipes/LinkPage",
  component: LinkPage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LinkPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Start: Story = {};
export const Text: Story = { args: { text: true } };
