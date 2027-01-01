import type { Meta, StoryObj } from "@storybook/web-components-vite";

type Args = { "default-slot": string };

const meta = {
  title: "Patterns/FloatingBar",
  component: "kd-floating-bar",
  tags: ["autodocs"],
  // In a frame of its own, because it sticks to the window
  parameters: { docs: { story: { inline: false, height: "12rem" } } },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: {
    "default-slot": `<kd-theme-switch variant="dropdown" minimal></kd-theme-switch>
<kd-link href="#imprint" standalone current>Imprint</kd-link>
<kd-link href="#privacy" standalone>Privacy</kd-link>
<kd-link href="https://example.com" target="_blank" standalone>Source code</kd-link>`,
  },
};
