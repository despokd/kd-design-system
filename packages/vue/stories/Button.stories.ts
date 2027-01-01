import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Button from "../src/Button.vue";

const meta = {
  title: "Primitives/Button",
  component: Button,
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", default: "Send message" },
};
export const Secondary: Story = {
  args: { variant: "secondary", default: "Copy code" },
};
export const Quiet: Story = {
  args: { variant: "quiet", default: "Show details" },
};
export const Danger: Story = {
  args: { variant: "danger", default: "Delete entry" },
};
export const Large: Story = {
  args: { size: "large", default: "Start game" },
};
export const Disabled: Story = {
  args: { disabled: true, default: "Save changes" },
};
export const WithLeading: Story = {
  args: { variant: "secondary", leading: "01", default: "Open project" },
};
export const FullWidth: Story = {
  args: {
    variant: "secondary",
    size: "large",
    fullWidth: true,
    leading: "01",
    default: "Open project",
  },
};
export const AsLink: Story = {
  args: { variant: "secondary", href: "#projects", default: "View projects" },
};
export const LongText: Story = {
  args: {
    default:
      "Send this unusually long message to everyone who is on the list right now",
  },
};
