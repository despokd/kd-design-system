export interface LinkProps {
  href: string;
  /** `_blank` opens a new tab. The link then shows an arrow and says so to screen readers. */
  target?: string;
  /** What screen readers hear after the text of a link that opens a new tab. */
  newTabLabel?: string;
  /** For a link outside running text, such as in a list or footer: as high as a button, so it is easy to hit. */
  standalone?: boolean;
  /** Bold and without a line, except for the current page. Only where the place shows that it is a link, such as in a navigation. */
  plain?: boolean;
  /** Marks the page the visitor is on, for a link in a navigation. */
  current?: boolean;
}

export const newTabLabel = "(opens in a new tab)";

export const linkClass = ({ standalone, plain }: Partial<LinkProps>): string =>
  `kd-link${standalone ? " kd-link--standalone" : ""}${plain ? " kd-link--plain" : ""}`;
