import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { h } from "vue";
import { contacts } from "../../../stories/recipes/contact-row.js";
import "../../../stories/recipes/contact-row.css";
import ContactRow from "./ContactRow.vue";

const meta = { title: "Recipes/ContactRow" } satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => () =>
    h(
      "ul",
      { class: "contact-list" },
      contacts.map((contact) => h("li", [h(ContactRow, { contact })])),
    ),
};
