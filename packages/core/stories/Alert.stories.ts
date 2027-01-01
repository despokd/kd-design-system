import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { AlertProps } from "../src/shared.js";

type Args = AlertProps & { "default-slot"?: string };

const meta = {
  title: "Patterns/Alert",
  component: "kd-alert",
  tags: ["autodocs"],
  args: {
    "default-slot": "This page is from 2019. It has not been checked since.",
  },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const Success: Story = {
  args: { variant: "success", "default-slot": "Your message was sent." },
};
export const Warning: Story = { args: { variant: "warning" } };
export const Critical: Story = {
  args: {
    variant: "critical",
    "default-slot": "Your message was not sent. Try again, or write an email.",
  },
};
export const Translated: Story = {
  args: {
    variant: "warning",
    label: "Warnung",
    "default-slot": "Diese Seite ist von 2019.",
  },
};
export const Announced: Story = { args: { announce: true } };
export const AnnouncedCritical: Story = {
  args: {
    variant: "critical",
    announce: true,
    "default-slot": "Your message was not sent. Try again, or write an email.",
  },
};
