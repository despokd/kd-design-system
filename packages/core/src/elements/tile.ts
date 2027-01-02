import "@despokd/kd-design-system/css/tile.css";
import { tileClass, type TileProps } from "../tile.js";
import { define, h } from "./define.js";

/**
 * @slot default A short text.
 * @slot media An image at the top, which fills the width. Set `--kd-tile-media` for the colour behind it.
 * @slot title Inside the heading.
 * @slot meta Facts, such as Tags.
 * @slot actions Buttons at the bottom. Their names say what they apply to: "Delete entry 3".
 */
export const TileElement = define<TileProps>(
  "kd-tile",
  { level: 3, highlighted: false },
  ({ level, highlighted }, slot) => {
    const part = (name: string, children: Node[]) =>
      children.length > 0 &&
      h("div", { class: `kd-tile__${name}` }, ...children);
    return h(
      "div",
      { class: tileClass({ highlighted }) },
      part("media", slot("media")),
      h(`h${level}`, { class: "kd-tile__title" }, ...slot("title")),
      part(
        "text",
        // Line breaks between the slots are no text
        slot().some((node) => node.textContent?.trim()) ? slot() : [],
      ),
      part("meta", slot("meta")),
      part("actions", slot("actions")),
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-tile": InstanceType<typeof TileElement>;
  }
}
