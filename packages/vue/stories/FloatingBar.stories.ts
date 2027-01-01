import type { Meta, StoryObj } from "@storybook/vue3-vite";
import type { LinkProps } from "@despokd/kd-design-system/shared";
import { h } from "vue";
import FloatingBar from "../src/FloatingBar.vue";
import Link from "../src/Link.vue";
import ThemeSwitch from "../src/ThemeSwitch.vue";

const meta = {
  title: "Patterns/FloatingBar",
  component: FloatingBar,
  tags: ["autodocs"],
  // In a frame of its own, because it sticks to the window
  parameters: { docs: { story: { inline: false, height: "12rem" } } },
} satisfies Meta<typeof FloatingBar>;

export default meta;

type Story = StoryObj<typeof meta>;

const link = (label: string, props: LinkProps) =>
  h(Link, { ...props, standalone: true }, () => label);

export const Default: Story = {
  args: {
    default: () => [
      h(ThemeSwitch, { variant: "dropdown", minimal: true }),
      link("Imprint", { href: "#imprint", current: true }),
      link("Privacy", { href: "#privacy" }),
      link("Source code", { href: "https://example.com", target: "_blank" }),
    ],
  },
};
