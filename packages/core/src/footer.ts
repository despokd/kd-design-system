import type { LinkProps } from "./link.js";

export interface FooterLink extends Pick<LinkProps, "href" | "target"> {
  label: string;
}

export interface FooterProps extends Pick<LinkProps, "newTabLabel"> {
  links?: FooterLink[];
  /** One small centred line, to go with a minimal AppHeader. */
  minimal?: boolean;
}

export const footerClass = ({ minimal }: { minimal?: boolean }): string =>
  minimal ? "kd-footer kd-footer--minimal" : "kd-footer";
