import type { Meta, StoryObj } from "@storybook/vue3-vite";
import FormDialog from "./FormDialog.vue";

const meta = {
  title: "Recipes/FormDialog",
  component: FormDialog,
} satisfies Meta<typeof FormDialog>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
