import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { TextFieldProps } from "../src/shared.js";

type Args = TextFieldProps & { value?: string; disabled?: boolean };

const meta = {
  title: "Primitives/TextField",
  component: "kd-text-field",
  tags: ["autodocs"],
  args: { label: "Email address" },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: "Only used to answer you." } };
export const Invalid: Story = {
  args: { value: "alex@", error: "The part after the @ is missing." },
};
export const Multiline: Story = { args: { label: "Message", multiline: true } };
export const Disabled: Story = {
  args: { value: "alex@example.com", disabled: true },
};
export const LongText: Story = {
  args: {
    label: "Name of the person or organisation the invoice is addressed to",
    hint: "As written in the contract, with the legal form and without abbreviations.",
    value: "Donaudampfschifffahrtsgesellschaft",
  },
};
