import type { Meta, StoryObj } from "@storybook/web-components-vite";
import html from "../../../stories/article.html?raw";
import person from "../../../stories/person.svg";
import { footerLinks, links } from "../../../stories/recipes/link-page.js";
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
      <kd-theme-switch minimal slot="actions"></kd-theme-switch>
    </kd-app-header>
    ${main}
    <kd-footer minimal links='${JSON.stringify(footerLinks)}'></kd-footer>
  </div>`;

export const Start: StoryObj = {
  render: () =>
    page(`
    <main id="main" tabindex="-1" class="link-page__profile">
      <kd-avatar src="${person}" alt="" size="large"></kd-avatar>
      <kd-title level="1">Alex Example</kd-title>
      <p>Builds small things for the web.</p>
      <ul class="link-page__links">
        ${links
          .map(
            ({ name, url, number }) => `
        <li>
          <kd-button href="${url}" variant="secondary" size="large" full-width>
            <span slot="leading">${number}</span>${name}
          </kd-button>
        </li>`,
          )
          .join("")}
      </ul>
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
