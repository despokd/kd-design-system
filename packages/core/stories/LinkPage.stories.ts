import type { Meta, StoryObj } from "@storybook/web-components-vite";
import html from "../../../stories/article.html?raw";
import person from "../../../stories/person.svg";
import { links } from "../../../stories/link-hub.js";
import { footerLinks } from "../../../stories/recipes/link-page.js";
import { languages } from "../../../stories/switch.js";
import "../../../stories/recipes/link-page.css";

const meta = {
  title: "Recipes/LinkPage",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;

const page = (main: string) => `
  <div class="link-page">
    <kd-app-header home-href="#" minimal>
      Example
      <kd-switch slot="actions" label="Language" value="en" variant="dropdown" minimal
        options='${JSON.stringify(languages)}'></kd-switch>
      <kd-theme-switch variant="dropdown" minimal slot="actions"></kd-theme-switch>
    </kd-app-header>
    ${main}
    <kd-footer minimal links='${JSON.stringify(footerLinks)}'></kd-footer>
  </div>`;

export const Start: StoryObj = {
  render: () =>
    page(`
    <main id="main" tabindex="-1" class="link-page__start">
      <div class="link-page__intro">
        <kd-title level="1">Alex Example</kd-title>
        <div class="link-page__readout">
          <kd-readout label="Motto"><span slot="leading">★</span>Builds small things for the web.</kd-readout>
        </div>
      </div>
      <kd-link-hub links='${JSON.stringify(links)}'>
        <kd-avatar slot="media" src="${person}" alt="" size="fill"></kd-avatar>
      </kd-link-hub>
    </main>`),
};

export const Text: StoryObj = {
  render: () =>
    page(`
    <main id="main" tabindex="-1" class="link-page__text">
      <kd-title level="1">Imprint</kd-title>
      <kd-article>${html}</kd-article>
    </main>`),
};
