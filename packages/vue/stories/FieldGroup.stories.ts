import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { createStaticVNode, h } from "vue";
import { mail, plus } from "../../../stories/icons.js";
import Button from "../src/Button.vue";
import FieldGroup from "../src/FieldGroup.vue";
import TextField from "../src/TextField.vue";

const meta = {
  title: "Patterns/FieldGroup",
  component: FieldGroup,
  tags: ["autodocs"],
  args: {
    label: "Email",
    leading: () => createStaticVNode(mail, 1),
    actions: () =>
      h(
        Button,
        { variant: "quiet" },
        {
          leading: () => createStaticVNode(plus, 1),
          default: () => "Add email",
        },
      ),
  },
} satisfies Meta<typeof FieldGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    default: () => [
      h(TextField, { label: "Address 1", value: "alex@example.org" }),
      h(TextField, { label: "Address 2", value: "office@example.org" }),
    ],
  },
};
export const Empty: Story = {};
