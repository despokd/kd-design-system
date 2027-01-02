import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { ErrorPageProps } from "../src/shared.js";

type Args = ErrorPageProps & { [slot: `${string}-slot`]: string };

const meta = {
  title: "Patterns/ErrorPage",
  component: "kd-error-page",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: {
    heading: "This page does not exist",
    "default-slot": "The address may be mistyped, or the page has moved.",
    "actions-slot": '<kd-button href="#next">Go to the start page</kd-button>',
  },
};
export const OtherCode: Story = {
  args: {
    heading: "The server does not answer",
    code: "503",
    "default-slot": "Try again in a few minutes.",
  },
};
