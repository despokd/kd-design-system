import type { Meta, StoryObj } from "@storybook/vue3-vite";
import GameTile from "./GameTile.vue";

const meta = {
  title: "Recipes/GameTile",
  component: GameTile,
} satisfies Meta<typeof GameTile>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
