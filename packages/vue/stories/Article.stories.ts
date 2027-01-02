import type { Meta, StoryObj } from "@storybook/vue3-vite";
import code from "../../../stories/code.html?raw";
import html from "../../../stories/article.html?raw";
import Article from "../src/Article.vue";

const meta = {
  title: "Patterns/Article",
  component: Article,
  tags: ["autodocs"],
} satisfies Meta<typeof Article>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => ({
    components: { Article },
    setup: () => ({ html }),
    template: `<Article><div v-html="html" /></Article>`,
  }),
};
export const Code: Story = {
  render: () => ({
    components: { Article },
    setup: () => ({ code }),
    template: `<Article><div v-html="code" /></Article>`,
  }),
};
