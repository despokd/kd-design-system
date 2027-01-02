import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Mention from "../src/Mention.vue";

const meta = {
  title: "Patterns/Mention",
  component: Mention,
  tags: ["autodocs"],
} satisfies Meta<typeof Mention>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Translated: Story = {
  args: {
    text: "Gestaltung inspiriert von der Anime-Serie",
    href: "https://de.wikipedia.org/wiki/Neon_Genesis_Evangelion",
    newTabLabel: "(öffnet einen neuen Tab)",
  },
};
