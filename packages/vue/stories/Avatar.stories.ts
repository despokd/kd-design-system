import type { Meta, StoryObj } from "@storybook/vue3-vite";
import person from "../../../stories/person.svg";
import Avatar from "../src/Avatar.vue";

const meta = {
  title: "Primitives/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Image: Story = { args: { src: person, alt: "Alex Example" } };
export const Initials: Story = {
  args: { initials: "AE", alt: "Alex Example" },
};
export const BesideName: Story = {
  args: { initials: "AE", alt: "", size: "small" },
};
export const Large: Story = {
  args: { src: person, alt: "Alex Example", size: "large" },
};
