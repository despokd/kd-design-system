import "@despokd/kd-design-system/css/footer.css";
import type { FooterProps } from "../footer.js";
import { newTabLabel } from "../link.js";
import { define, h } from "./define.js";
import { link } from "./link.js";

/** @slot default Short text in front of the links. */
export const FooterElement = define<Required<FooterProps>>(
  "kd-footer",
  { links: [], newTabLabel },
  ({ links, newTabLabel }, slot) =>
    h(
      "footer",
      { class: "kd-footer" },
      ...slot(),
      links.length > 0 &&
        h(
          "ul",
          { class: "kd-footer__links" },
          ...links.map(({ label, ...props }) =>
            h(
              "li",
              {},
              link({ ...props, newTabLabel, standalone: true }, label),
            ),
          ),
        ),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-footer": InstanceType<typeof FooterElement>;
  }
}
