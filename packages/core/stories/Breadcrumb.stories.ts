import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { longWay, way } from "../../../stories/breadcrumb.js";
import type { BreadcrumbProps } from "../src/shared.js";

type Args = BreadcrumbProps;

const meta = {
  title: "Patterns/Breadcrumb",
  component: "kd-breadcrumb",
  tags: ["autodocs"],
} satisfies Meta<Args>;

export default meta;

type Story = StoryObj<Args>;

export const Default: Story = { args: { items: way } };
export const LongText: Story = { args: { items: longWay } };
