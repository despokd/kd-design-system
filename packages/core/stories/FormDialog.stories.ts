import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { kinds } from "../../../stories/fields.js";
import { bin, mail, plus } from "../../../stories/icons.js";
import "../../../stories/recipes/form-dialog.css";

const meta = { title: "Recipes/FormDialog" } satisfies Meta;

export default meta;

const options = JSON.stringify(kinds);

const entry = (kind: string, email: string) => `
  <div class="form-dialog__entry">
    <kd-multi-select label="Kind" options='${options}' value='["${kind}"]'></kd-multi-select>
    <kd-text-field label="Address" inputmode="email" value="${email}"></kd-text-field>
    <kd-icon-button variant="quiet" label="Delete ${email}">${bin}</kd-icon-button>
  </div>`;

export const Default: StoryObj = {
  render: () => `
  <kd-modal open heading="Alex Example" size="large">
    <form id="contact">
      <kd-text-field label="Name" value="Alex Example"></kd-text-field>
      <kd-field-group label="Email">
        <span slot="leading">${mail}</span>
        ${entry("home", "alex@example.org")}
        ${entry("work", "office@example.org")}
        <kd-button slot="actions" variant="quiet"><span slot="leading">${plus}</span>Add email</kd-button>
      </kd-field-group>
      <kd-date-field label="Birthday" value="--03-14" year-optional hint="Year missing"></kd-date-field>
    </form>
    <div slot="actions" class="form-dialog__delete"><kd-button variant="danger">Delete contact</kd-button></div>
    <kd-button slot="actions" variant="secondary">Cancel</kd-button>
    <kd-button slot="actions" type="submit" form="contact">Save contact</kd-button>
  </kd-modal>`,
};
