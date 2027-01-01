import type { Meta, StoryObj } from "@storybook/web-components-vite";
import person from "../../../stories/person.svg";
import type { AvatarProps } from "../src/shared.js";

type Args = AvatarProps;

const meta = {
  title: "Primitives/Avatar",
  component: "kd-avatar",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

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
