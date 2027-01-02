import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import Button from "../src/Button.vue";
import ErrorPage from "../src/ErrorPage.vue";

const meta = {
  title: "Patterns/ErrorPage",
  component: ErrorPage,
  tags: ["autodocs"],
} satisfies Meta<typeof ErrorPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: "This page does not exist",
    default: "The address may be mistyped, or the page has moved.",
    actions: () => h(Button, { href: "#next" }, () => "Go to the start page"),
  },
};
export const OtherCode: Story = {
  args: {
    heading: "The server does not answer",
    code: "503",
    default: "Try again in a few minutes.",
  },
};
