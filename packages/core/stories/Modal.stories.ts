import type { Meta, StoryObj } from "@storybook/web-components-vite";
import html from "../../../stories/article.html?raw";
import type { ModalProps } from "../src/shared.js";

type Args = ModalProps & { open?: boolean };

const meta = {
  title: "Patterns/Modal",
  component: "kd-modal",
  tags: ["autodocs"],
  args: { heading: "Delete entry?" },
  render: ({ heading, size = "medium", open }) => `
    <kd-button onclick="this.nextElementSibling.open = true">Open dialog</kd-button>
    <kd-modal heading="${heading}" size="${size}" ${open ? "open" : ""}>
      ${size === "large" ? `<kd-article>${html}</kd-article>` : "The entry cannot be restored."}
      ${
        size === "large"
          ? ""
          : `<kd-button slot="actions" variant="secondary" onclick="this.closest('kd-modal').open = false">Keep entry</kd-button>
             <kd-button slot="actions" variant="danger" onclick="this.closest('kd-modal').open = false">Delete entry</kd-button>`
      }
    </kd-modal>`,
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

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
