import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import AppHeader from "../src/AppHeader.vue";
import Link from "../src/Link.vue";
import ThemeSwitch from "../src/ThemeSwitch.vue";

const meta = {
  title: "Patterns/AppHeader",
  component: AppHeader,
  tags: ["autodocs"],
} satisfies Meta<typeof AppHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { default: "Example" } };
export const WithActions: Story = {
  args: { default: "Example", actions: () => h(ThemeSwitch) },
};
export const WithNavigation: Story = {
  args: {
    default: "Example",
    navigation: () => [
      h(Link, { href: "#entries", standalone: true, current: true }, () => [
        "Entries",
      ]),
      h(Link, { href: "#about", standalone: true }, () => ["About"]),
    ],
    actions: () => h(ThemeSwitch, { variant: "dropdown", minimal: true }),
  },
};
export const Minimal: Story = {
  args: {
    minimal: true,
    default: "Example",
    actions: () => h(ThemeSwitch, { variant: "dropdown", minimal: true }),
  },
};
