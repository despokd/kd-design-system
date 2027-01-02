export interface AppHeaderProps {
  /** Where the site's name leads. */
  homeHref?: string;
  /** Text of the skip link, which appears when it gets the focus. */
  skipLabel?: string;
  /** The main content: `<main id="main" tabindex="-1">`. */
  skipHref?: string;
  /** One small centred line, for a site with few pages. A ThemeSwitch inside fits with `variant="dropdown"` and `minimal`. */
  minimal?: boolean;
  /** Names the navigation for screen readers, when there is one. */
  navigationLabel?: string;
}

export const appHeaderDefaults: Required<AppHeaderProps> = {
  homeHref: "/",
  skipLabel: "Skip to content",
  skipHref: "#main",
  minimal: false,
  navigationLabel: "Main",
};

export const appHeaderClass = ({ minimal }: { minimal?: boolean }): string =>
  minimal ? "kd-app-header kd-app-header--minimal" : "kd-app-header";
