import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { kinds } from "../../../stories/fields.js";
import type { MultiSelectProps } from "../src/shared.js";

type Args = MultiSelectProps & { value?: string[] };

const meta = {
  title: "Patterns/MultiSelect",
  component: "kd-multi-select",
  tags: ["autodocs"],
  args: { label: "Kind", options: kinds, value: ["main", "work"] },
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {};
export const Empty: Story = { args: { value: [] } };
