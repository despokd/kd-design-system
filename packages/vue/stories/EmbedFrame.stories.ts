import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import page from "../../../stories/embed.html?url&no-inline";
import Button from "../src/Button.vue";
import EmbedFrame from "../src/EmbedFrame.vue";

const button = (label: string) =>
  h(Button, { variant: "secondary" }, () => label);

const meta = {
  title: "Patterns/EmbedFrame",
  component: EmbedFrame,
  tags: ["autodocs"],
  args: {
    src: page,
    label: "Example page",
    title: () => "example.com",
    default: () => "The privacy policy of example.com applies to this page.",
    actions: () => [button("Copy link"), button("Close page")],
  },
} satisfies Meta<typeof EmbedFrame>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
