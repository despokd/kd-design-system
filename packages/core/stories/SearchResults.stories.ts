import type { Meta, StoryObj } from "@storybook/web-components-vite";
import {
  options,
  typeMatch,
  typeNoMatch,
} from "../../../stories/search-results.js";
import type { SearchResultsProps } from "../src/shared.js";

const meta = {
  title: "Patterns/SearchResults",
  component: "kd-search-results",
  tags: ["autodocs"],
  args: { label: "Search entries", options },
} satisfies Meta<SearchResultsProps>;

export default meta;

type Story = StoryObj<SearchResultsProps>;

export const Default: Story = {};
export const Placeholder: Story = { args: { placeholder: "Such as sketch" } };
export const WithResults: Story = { play: typeMatch };
export const WithoutResults: Story = { play: typeNoMatch };
