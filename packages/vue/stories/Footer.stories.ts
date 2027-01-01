import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { footerLinks } from "../../../stories/recipes/link-page.js";
import Footer from "../src/Footer.vue";

const meta = {
  title: "Patterns/Footer",
  component: Footer,
  tags: ["autodocs"],
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { links: footerLinks } };
export const WithText: Story = {
  args: { links: footerLinks, default: "Made by Alex Example" },
};
export const Minimal: Story = { args: { links: footerLinks, minimal: true } };
