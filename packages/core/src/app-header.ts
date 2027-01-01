export interface AppHeaderProps {
  /** Where the site's name leads. */
  homeHref?: string;
  /** Text of the skip link, which appears when it gets the focus. */
  skipLabel?: string;
  /** The main content: `<main id="main" tabindex="-1">`. */
  skipHref?: string;
}

export const appHeaderDefaults: Required<AppHeaderProps> = {
  homeHref: "/",
  skipLabel: "Skip to content",
  skipHref: "#main",
};
