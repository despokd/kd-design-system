import "@despokd/kd-design-system/css/breadcrumb.css";
import { breadcrumbLabel, type BreadcrumbProps } from "../breadcrumb.js";
import { define, h } from "./define.js";
import { link } from "./link.js";

export const BreadcrumbElement = define<BreadcrumbProps>(
  "kd-breadcrumb",
  { items: [], label: breadcrumbLabel },
  ({ items, label }) =>
    h(
      "nav",
      { class: "kd-breadcrumb", "aria-label": label },
      h(
        "ol",
        { class: "kd-breadcrumb__items" },
        ...items.map((item) =>
          h(
            "li",
            { class: "kd-breadcrumb__item" },
            item.href === undefined
              ? h("span", { "aria-current": "page" }, item.label)
              : link({ href: item.href, standalone: true }, item.label),
          ),
        ),
      ),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-breadcrumb": InstanceType<typeof BreadcrumbElement>;
  }
}
