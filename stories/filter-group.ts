/** Example options for FilterGroup. */
import type { FilterOption } from "@despokd/kd-design-system/shared";

export const topics: FilterOption[] = [
  { value: "", label: "All", count: 24, all: true },
  { value: "css", label: "CSS", count: 9 },
  { value: "svelte", label: "Svelte", count: 7 },
  { value: "vue", label: "Vue", count: 4 },
  { value: "other", label: "Other topics", count: 1 },
];
