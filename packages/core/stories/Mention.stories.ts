import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { MentionProps } from "../src/shared.js";

type Args = MentionProps;

const meta = {
  title: "Patterns/Mention",
  component: "kd-mention",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const Translated: Story = {
  args: {
    text: "Gestaltung inspiriert von der Anime-Serie",
    href: "https://de.wikipedia.org/wiki/Neon_Genesis_Evangelion",
    newTabLabel: "(öffnet einen neuen Tab)",
  },
};
