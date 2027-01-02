import "@despokd/kd-design-system/css/tag.css";
import { tagClass, type TagProps } from "../tag.js";
import { define, h } from "./define.js";

/** @slot default One to three words. */
export const TagElement = define<TagProps>(
  "kd-tag",
  { strong: false },
  (props, slot) => h("span", { class: tagClass(props) }, ...slot()),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-tag": InstanceType<typeof TagElement>;
  }
}
