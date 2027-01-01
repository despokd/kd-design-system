import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { links, longLinks } from "../../../stories/link-hub.js";
import person from "../../../stories/person.svg";
import type { LinkHubProps } from "../src/shared.js";

type Args = LinkHubProps & { "media-slot": string };

const meta = {
  title: "Patterns/LinkHub",
  component: "kd-link-hub",
  tags: ["autodocs"],
  args: {
    links,
    "media-slot": `<kd-avatar src="${person}" alt="Alex Example" size="fill"></kd-avatar>`,
  },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const LongText: Story = { args: { links: longLinks } };
