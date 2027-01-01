import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Alert from "../src/Alert.vue";

const meta = {
  title: "Patterns/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: { default: "This page is from 2019. It has not been checked since." },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Danger: Story = {
  args: {
    variant: "danger",
    default: "Your message was not sent. Try again, or write an email.",
  },
};
export const Announced: Story = { args: { announce: true } };
export const AnnouncedDanger: Story = {
  args: {
    variant: "danger",
    announce: true,
    default: "Your message was not sent. Try again, or write an email.",
  },
};
