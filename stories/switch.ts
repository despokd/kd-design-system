/** Example options for Switch. */
import type { SwitchOption } from "@despokd/kd-design-system/shared";

export const views: SwitchOption[] = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "map", label: "Map" },
];

export const languages: SwitchOption[] = [
  { value: "en", label: "English", lang: "en" },
  { value: "de", label: "Deutsch", lang: "de" },
];

/** The same choice as part of the address. */
export const languageLinks: SwitchOption[] = [
  { value: "en", label: "EN", lang: "en", hint: "English", href: "#en" },
  { value: "de", label: "DE", lang: "de", hint: "Deutsch", href: "#de" },
];
