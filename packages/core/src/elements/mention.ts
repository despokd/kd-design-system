import "@despokd/kd-design-system/css/mention.css";
import { newTabLabel } from "../link.js";
import { inspiration, type MentionProps } from "../mention.js";
import { define, h } from "./define.js";
import { link } from "./link.js";

export const MentionElement = define<MentionProps>(
  "kd-mention",
  { text: inspiration.text, href: inspiration.href, newTabLabel },
  ({ text, href = inspiration.href, newTabLabel: label }) =>
    h(
      "p",
      { class: "kd-mention" },
      `${text} `,
      link(
        { href, target: "_blank", newTabLabel: label },
        h("span", { lang: "en" }, inspiration.name),
      ),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-mention": InstanceType<typeof MentionElement>;
  }
}
