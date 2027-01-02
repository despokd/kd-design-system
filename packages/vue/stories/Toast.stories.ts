import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Toast from "../src/Toast.vue";

const meta = {
  title: "Patterns/Toast",
  component: Toast,
  tags: ["autodocs"],
  args: { message: "Entry 3 saved", open: true, duration: 0 },
} satisfies Meta<typeof Toast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ClosesByItself: Story = { args: { duration: 1000 } };
export const LongText: Story = {
  args: {
    message:
      "The entry “Donaudampfschifffahrtsgesellschaft” and its 12 attachments were saved",
  },
};
