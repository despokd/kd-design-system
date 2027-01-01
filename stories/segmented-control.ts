/** Example options for SegmentedControl. */
import type { SegmentedControlOption } from "@despokd/kd-design-system/shared";

export const views: SegmentedControlOption[] = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "map", label: "Map" },
];

export const languages: SegmentedControlOption[] = [
  { value: "en", label: "EN", description: "English", lang: "en" },
  { value: "de", label: "DE", description: "Deutsch", lang: "de" },
];
