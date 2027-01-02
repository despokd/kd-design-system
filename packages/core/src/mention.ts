import type { LinkProps } from "./link.js";

export interface MentionProps extends Pick<LinkProps, "newTabLabel"> {
  /** The words in front of the name, for translation. Say what the note is about when it is not the whole website. */
  text?: string;
  /** Where the name leads, such as an encyclopedia in the language of the page. Opens a new tab. */
  href?: string;
}

/** What inspired the look of this major version. */
export const inspiration = {
  text: "Design inspired by the anime series",
  name: "Neon Genesis Evangelion",
  href: "https://en.wikipedia.org/wiki/Neon_Genesis_Evangelion",
} as const;
