import type { Meta, StoryObj } from "@storybook/web-components-vite";
import person from "../../../stories/person.svg";
import type { TileProps } from "../src/shared.js";

type Args = TileProps & { [slot: `${string}-slot`]: string };

const meta = {
  title: "Patterns/Tile",
  component: "kd-tile",
  tags: ["autodocs"],
  args: {
    "title-slot": "Example A",
    "default-slot": "A short description in one sentence.",
  },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

const everything = {
  "media-slot": `<img src="${person}" alt="">`,
  "meta-slot": "<kd-tag>2 to 8 people</kd-tag> <kd-tag strong>New</kd-tag>",
  "actions-slot": "<kd-button>Open Example A</kd-button>",
};

export const Default: Story = {};
export const Everything: Story = { args: everything };
export const Highlighted: Story = {
  args: { ...everything, highlighted: true },
};
export const TitleOnly: Story = { args: { "default-slot": "" } };
export const LongText: Story = {
  args: {
    "title-slot":
      "AVeryLongTitleWithoutAnySpaceThatHasToBreakSomewhereOnANarrowScreen",
    "default-slot":
      "A description that is much longer than usual, because someone had a lot to say about this entry and did not want to leave anything out.",
  },
};
