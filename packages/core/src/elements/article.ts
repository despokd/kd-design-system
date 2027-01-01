import "@despokd/kd-design-system/css/article.css";
import { define, h } from "./define.js";

/** @slot default Plain HTML, such as the output of a CMS or Markdown. */
export const ArticleElement = define<object>("kd-article", {}, (_, slot) =>
  h("article", { class: "kd-article" }, ...slot()),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-article": InstanceType<typeof ArticleElement>;
  }
}
