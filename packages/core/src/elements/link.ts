import "@despokd/kd-design-system/css/link.css";
import { linkClass, newTabLabel, type LinkProps } from "../link.js";
import { define, h } from "./define.js";

/** Passed on to the link as they are. */
interface NativeProps {
  rel?: string;
  download?: string;
}

export const link = (
  {
    newTabLabel: label = newTabLabel,
    standalone,
    plain,
    current,
    ...native
  }: LinkProps & NativeProps,
  ...content: (Node | string)[]
) =>
  h(
    "a",
    {
      ...native,
      class: linkClass({ standalone, plain }),
      "aria-current": current ? "page" : undefined,
    },
    ...content,
    native.target === "_blank" &&
      h("span", { class: "kd-link__hint" }, ` ${label}`),
  );

/** @slot default The text. It says where the link leads, also when read on its own. */
export const LinkElement = define<LinkProps & NativeProps>(
  "kd-link",
  {
    href: "",
    target: undefined,
    newTabLabel,
    standalone: false,
    plain: false,
    current: false,
    rel: undefined,
    download: undefined,
  },
  (props, slot) => link(props, ...slot()),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-link": InstanceType<typeof LinkElement>;
  }
}
