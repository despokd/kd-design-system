import type { Meta, StoryObj } from "@storybook/web-components-vite";
import html from "../../../stories/article.html?raw";

type Args = { "default-slot": string };

const meta = {
  title: "Patterns/Article",
  component: "kd-article",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = { args: { "default-slot": html } };
