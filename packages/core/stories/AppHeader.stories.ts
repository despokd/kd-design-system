import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { AppHeaderProps } from "../src/shared.js";

type Args = AppHeaderProps & {
  "default-slot": string;
  "navigation-slot"?: string;
  "actions-slot"?: string;
};

const meta = {
  title: "Patterns/AppHeader",
  component: "kd-app-header",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = { args: { "default-slot": "Example" } };
export const WithActions: Story = {
  args: {
    "default-slot": "Example",
    "actions-slot": "<kd-theme-switch></kd-theme-switch>",
  },
};
export const WithNavigation: Story = {
  args: {
    "default-slot": "Example",
    "navigation-slot": `<kd-link href="#entries" standalone current>Entries</kd-link>
      <kd-link href="#about" standalone>About</kd-link>`,
    "actions-slot":
      '<kd-theme-switch variant="dropdown" minimal></kd-theme-switch>',
  },
};
export const Minimal: Story = {
  args: {
    minimal: true,
    "default-slot": "Example",
    "actions-slot":
      '<kd-theme-switch variant="dropdown" minimal></kd-theme-switch>',
  },
};
