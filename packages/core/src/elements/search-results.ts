import "@despokd/kd-design-system/css/search-results.css";
import {
  connectSearchResults,
  searchResultsCount,
  searchResultsEmpty,
  type SearchResultsProps,
} from "../search-results.js";
import { define, h } from "./define.js";

let count = 0;

/** Fires `choose` when a result is chosen; `event.detail` is its `value`. */
export const SearchResultsElement = define<SearchResultsProps>(
  "kd-search-results",
  {
    label: "",
    options: [],
    placeholder: undefined,
    countText: searchResultsCount,
    emptyText: searchResultsEmpty,
  },
  (props) => {
    const id = `kd-search-results-${++count}`;
    const field = h(
      "div",
      { class: "kd-search-results__field" },
      h("input", {
        class: "kd-search-results__input",
        id,
        type: "text",
        role: "combobox",
        autocomplete: "off",
        enterkeyhint: "search",
        "aria-autocomplete": "list",
        "aria-expanded": "false",
        "aria-controls": `${id}-list`,
        placeholder: props.placeholder,
      }),
      h("ul", {
        class: "kd-search-results__list",
        id: `${id}-list`,
        role: "listbox",
        "aria-label": props.label,
        hidden: true,
      }),
      h("p", { class: "kd-search-results__status", role: "status" }),
    );
    connectSearchResults(
      field,
      () => props,
      (value) =>
        field.dispatchEvent(
          new CustomEvent("choose", { bubbles: true, detail: value }),
        ),
    );
    return h(
      "div",
      { class: "kd-search-results" },
      h("label", { class: "kd-search-results__name", for: id }, props.label),
      field,
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-search-results": InstanceType<typeof SearchResultsElement>;
  }
}
