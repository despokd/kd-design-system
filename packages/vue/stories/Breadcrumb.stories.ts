import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { longWay, way } from "../../../stories/breadcrumb.js";
import Breadcrumb from "../src/Breadcrumb.vue";

const meta = {
  title: "Patterns/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
} satisfies Meta<typeof Breadcrumb>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { items: way } };
export const LongText: Story = { args: { items: longWay } };
