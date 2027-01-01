import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import { links, longLinks } from "../../../stories/link-hub.js";
import person from "../../../stories/person.svg";
import Avatar from "../src/Avatar.vue";
import LinkHub from "../src/LinkHub.vue";

const meta = {
  title: "Patterns/LinkHub",
  component: LinkHub,
  tags: ["autodocs"],
  args: {
    links,
    media: () => h(Avatar, { src: person, alt: "Alex Example", size: "fill" }),
  },
} satisfies Meta<typeof LinkHub>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongText: Story = { args: { links: longLinks } };
