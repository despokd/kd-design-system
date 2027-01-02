import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import Modal from "../src/Modal.vue";
import ModalDemo from "./ModalDemo.vue";

const meta = {
  title: "Patterns/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: { heading: "Delete entry?" },
  render: (args) => () => h(ModalDemo, args),
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Question: Story = {};
export const LongText: Story = { args: { heading: "Imprint", size: "large" } };
// Not on the docs page, where they would cover everything
export const QuestionOpen: Story = {
  args: { open: true },
  tags: ["!autodocs"],
};
export const LongTextOpen: Story = {
  args: { ...LongText.args, open: true },
  tags: ["!autodocs"],
};
