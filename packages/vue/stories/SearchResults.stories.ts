import type { Meta, StoryObj } from "@storybook/vue3-vite";
import {
  options,
  typeMatch,
  typeNoMatch,
} from "../../../stories/search-results.js";
import SearchResults from "../src/SearchResults.vue";

const meta = {
  title: "Patterns/SearchResults",
  component: SearchResults,
  tags: ["autodocs"],
  args: { label: "Search entries", options },
} satisfies Meta<typeof SearchResults>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Placeholder: Story = { args: { placeholder: "Such as sketch" } };
export const WithResults: Story = { play: typeMatch };
export const WithoutResults: Story = { play: typeNoMatch };
