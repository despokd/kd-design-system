/** Example ways for Breadcrumb. */
import type { BreadcrumbItem } from "@despokd/kd-design-system/shared";

export const way: BreadcrumbItem[] = [
  { label: "Home", href: "#home" },
  { label: "Articles", href: "#articles" },
  { label: "Center a box" },
];

export const longWay: BreadcrumbItem[] = [
  ...way.slice(0, 2),
  {
    label:
      "An article with a title that is much longer than usual and needs several lines on a phone",
  },
];
