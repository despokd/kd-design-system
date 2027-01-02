import type { Meta, StoryObj } from "@storybook/web-components-vite";
import page from "../../../stories/embed.html?url&no-inline";
import type { EmbedFrameProps } from "../src/shared.js";

type Args = EmbedFrameProps & { [slot: `${string}-slot`]: string };

const meta = {
  title: "Patterns/EmbedFrame",
  component: "kd-embed-frame",
  tags: ["autodocs"],
  args: {
    src: page,
    label: "Example page",
    "title-slot": "example.com",
    "default-slot": "The privacy policy of example.com applies to this page.",
    "actions-slot":
      '<kd-button variant="secondary">Copy link</kd-button> <kd-button variant="secondary">Close page</kd-button>',
  },
} satisfies Meta<Args>;

export default meta;

export const Default: StoryObj<Args> = {};
