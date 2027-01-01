import type { LinkProps } from "./link.js";

export interface FooterLink extends Pick<LinkProps, "href" | "target"> {
  label: string;
}

export interface FooterProps extends Pick<LinkProps, "newTabLabel"> {
  links?: FooterLink[];
}
