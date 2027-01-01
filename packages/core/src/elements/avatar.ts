import "@despokd/kd-design-system/css/avatar.css";
import { avatarClass, type AvatarProps } from "../avatar.js";
import { define, h } from "./define.js";

export const AvatarElement = define<AvatarProps>(
  "kd-avatar",
  { src: undefined, alt: "", initials: undefined, size: "medium" },
  ({ src, alt, initials = "", size }) => {
    const className = avatarClass({ size });
    if (src)
      return h(
        "span",
        { class: className },
        h("img", { class: "kd-avatar__image", src, alt }),
      );
    return alt
      ? h(
          "span",
          { class: className, role: "img", "aria-label": alt },
          initials,
        )
      : h("span", { class: className, "aria-hidden": "true" }, initials);
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-avatar": InstanceType<typeof AvatarElement>;
  }
}
