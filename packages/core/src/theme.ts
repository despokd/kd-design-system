export const themes = ["system", "dark", "light"] as const;

/** `system` follows the device. */
export type Theme = (typeof themes)[number];

export interface ThemeSwitchProps {
  /** Names the group of options. */
  label?: string;
  /** Names of the three options, for translation. */
  labels?: Record<Theme, string>;
  /** Shows icons only, for narrow places such as a minimal AppHeader. The names stay for screen readers and as tooltips. */
  minimal?: boolean;
}

export const themeSwitchClass = ({ minimal }: { minimal?: boolean }): string =>
  minimal ? "kd-theme-switch kd-theme-switch--minimal" : "kd-theme-switch";

export const themeLabels: Record<Theme, string> = {
  system: "System",
  dark: "Dark",
  light: "Light",
};

// theme-init.js uses the same key
const key = "kd-theme";

const parse = (value: string | null | undefined): Theme =>
  value === "dark" || value === "light" ? value : "system";

const device = () => matchMedia("(prefers-color-scheme: dark)");

function apply(theme: Theme): void {
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;

  // The browser bar only knows the device, so switch its two meta tags by hand
  for (const meta of document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"][media]',
  )) {
    const scheme = (meta.dataset.scheme ??= meta.media.includes("dark")
      ? "dark"
      : "light");
    if (theme === "system") meta.media = `(prefers-color-scheme: ${scheme})`;
    else meta.media = theme === scheme ? "all" : "not all";
  }
}

/** The current choice. `theme-init.js` has to run in the head of the page. */
export const getTheme = (): Theme =>
  parse(document.documentElement.dataset.theme);

/** Applies a theme and remembers it for this website. */
export function setTheme(theme: Theme): void {
  try {
    if (theme === "system") localStorage.removeItem(key);
    else localStorage.setItem(key, theme);
  } catch {
    // Blocked storage: the choice lasts until the page is closed
  }
  apply(theme);
}

/**
 * Reports the choice and the theme it results in, now and after each change:
 * by the switch, by another tab, or by the device while `system` is chosen.
 * Returns a function that stops it.
 */
export function onThemeChange(
  callback: (theme: Theme, result: "dark" | "light") => void,
): () => void {
  const report = () => {
    const theme = getTheme();
    callback(
      theme,
      theme === "system" ? (device().matches ? "dark" : "light") : theme,
    );
  };
  const fromOtherTab = (event: StorageEvent) => {
    // The key is null when the whole storage was cleared
    if (event.key === key || event.key === null) apply(parse(event.newValue));
  };
  const fromDevice = () => {
    if (getTheme() === "system") report();
  };
  const query = device();
  const observer = new MutationObserver(report);

  apply(getTheme());
  report();
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  addEventListener("storage", fromOtherTab);
  query.addEventListener("change", fromDevice);

  return () => {
    observer.disconnect();
    removeEventListener("storage", fromOtherTab);
    query.removeEventListener("change", fromDevice);
  };
}
