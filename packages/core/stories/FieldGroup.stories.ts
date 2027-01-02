import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { mail, plus } from "../../../stories/icons.js";
import type { FieldGroupProps } from "../src/shared.js";

type Args = FieldGroupProps & {
  "default-slot"?: string;
  "leading-slot"?: string;
  "actions-slot"?: string;
};

const meta = {
  title: "Patterns/FieldGroup",
  component: "kd-field-group",
  tags: ["autodocs"],
  args: {
    label: "Email",
    "leading-slot": mail,
    "actions-slot": `<kd-button variant="quiet"><span slot="leading">${plus}</span>Add email</kd-button>`,
  },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  args: {
    "default-slot": `<kd-text-field label="Address 1" value="alex@example.org"></kd-text-field>
      <kd-text-field label="Address 2" value="office@example.org"></kd-text-field>`,
  },
};
export const Empty: Story = {};
