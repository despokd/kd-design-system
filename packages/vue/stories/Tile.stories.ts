import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import person from "../../../stories/person.svg";
import Button from "../src/Button.vue";
import Tag from "../src/Tag.vue";
import Tile from "../src/Tile.vue";

const meta = {
  title: "Patterns/Tile",
  component: Tile,
  tags: ["autodocs"],
  args: {
    title: () => "Example A",
  },
} satisfies Meta<typeof Tile>;

export default meta;

type Story = StoryObj<typeof meta>;

const text = { default: () => "A short description in one sentence." };

const everything = {
  ...text,
  media: () => h("img", { src: person, alt: "" }),
  meta: () => [
    h(Tag, () => "2 to 8 people"),
    h(Tag, { strong: true }, () => "New"),
  ],
  actions: () => h(Button, () => "Open Example A"),
};

export const Default: Story = { args: text };
export const Everything: Story = { args: everything };
export const Highlighted: Story = {
  args: { ...everything, highlighted: true },
};
export const TitleOnly: Story = {};
export const LongText: Story = {
  args: {
    title: () =>
      "AVeryLongTitleWithoutAnySpaceThatHasToBreakSomewhereOnANarrowScreen",
    default: () =>
      "A description that is much longer than usual, because someone had a lot to say about this entry and did not want to leave anything out.",
  },
};
