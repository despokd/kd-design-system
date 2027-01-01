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
export const Success: Story = {
  args: { variant: "success", default: "Your message was sent." },
};
export const Warning: Story = { args: { variant: "warning" } };
export const Critical: Story = {
  args: {
    variant: "critical",
    default: "Your message was not sent. Try again, or write an email.",
  },
};
export const Translated: Story = {
  args: {
    variant: "warning",
    label: "Warnung",
    default: "Diese Seite ist von 2019.",
  },
};
export const Announced: Story = { args: { announce: true } };
export const AnnouncedCritical: Story = {
  args: {
    variant: "critical",
    announce: true,
    default: "Your message was not sent. Try again, or write an email.",
  },
};
