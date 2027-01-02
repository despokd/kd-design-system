import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { bin, pencil } from "../../../stories/icons.js";
import { contacts } from "../../../stories/recipes/contact-row.js";
import "../../../stories/recipes/contact-row.css";

const meta = { title: "Recipes/ContactRow" } satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => `
  <ul class="contact-list">
    ${contacts
      .map(
        ({ name, initials, company, phone, email }) => `
    <li>
      <kd-row level="2">
        <kd-avatar slot="media" initials="${initials}" alt="" size="small"></kd-avatar>
        <span slot="title">${name}</span>
        <span slot="meta">${company}</span>
        <kd-link href="tel:${phone.replaceAll(" ", "")}">${phone}</kd-link>
        <kd-link href="mailto:${email}">${email}</kd-link>
        <kd-icon-button slot="actions" variant="quiet" label="Edit ${name}">${pencil}</kd-icon-button>
        <kd-icon-button slot="actions" variant="quiet" label="Delete ${name}">${bin}</kd-icon-button>
      </kd-row>
    </li>`,
      )
      .join("")}
  </ul>`,
};
