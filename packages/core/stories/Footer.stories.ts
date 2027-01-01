import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { footerLinks } from "../../../stories/recipes/link-page.js";
import type { FooterProps } from "../src/shared.js";

type Args = FooterProps & { "default-slot"?: string };

const meta = {
  title: "Patterns/Footer",
  component: "kd-footer",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = { args: { links: footerLinks } };
export const WithText: Story = {
  args: { links: footerLinks, "default-slot": "Made by Alex Example" },
};
export const Minimal: Story = { args: { links: footerLinks, minimal: true } };
