import type { Meta, StoryObj } from "@storybook/web-components-vite";
import person from "../../../stories/person.svg";

const meta = { title: "Recipes/GameTile" } satisfies Meta;

export default meta;

export const Default: StoryObj = {
  render: () => `
    <kd-tile level="2" highlighted>
      <img slot="media" src="${person}" alt="">
      <span slot="title">Quick Sketch</span>
      Draw, and let others guess.
      <kd-tag slot="meta">2 to 8 players</kd-tag>
      <kd-tag slot="meta" strong>Recommended</kd-tag>
      <kd-button slot="actions">Play Quick Sketch</kd-button>
    </kd-tile>`,
};
