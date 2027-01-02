export interface SearchOption {
  value: string;
  label: string;
  /** A second, smaller line. It is searched too. */
  description?: string;
}

export interface SearchResultsProps {
  /** Names the field. */
  label: string;
  /** Everything that can be found. */
  options: SearchOption[];
  placeholder?: string;
  /** Read out when the results change. `{count}` becomes their number. */
  countText?: string;
  /** Shown when nothing matches. `{query}` becomes what was typed. */
  emptyText?: string;
}

export const searchResultsCount = "Results: {count}";
export const searchResultsEmpty = "No results for “{query}”";

/** Options that contain the query in their label or description. */
export function findOptions(
  options: SearchOption[],
  query: string,
): SearchOption[] {
  const wanted = query.trim().toLowerCase();
  if (!wanted) return [];
  return options.filter(({ label, description = "" }) =>
    [label, description].some((text) => text.toLowerCase().includes(wanted)),
  );
}

/**
 * Brings the field to life, the same way in all packages: fills the list while
 * someone types and lets them choose with the keyboard or the pointer. `field`
 * holds the input, the empty list and the empty status.
 */
export function connectSearchResults(
  field: HTMLElement,
  props: () => SearchResultsProps,
  choose: (value: string) => void,
): void {
  const input = field.querySelector("input")!;
  const list = field.querySelector("ul")!;
  const status = field.querySelector("p")!;
  let found: SearchOption[] = [];
  let active = 0;

  function activate(index: number) {
    active = index;
    [...list.children].forEach((item, position) =>
      item.setAttribute("aria-selected", String(position === index)),
    );
    const item = list.children[index];
    if (item) {
      input.setAttribute("aria-activedescendant", item.id);
      item.scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }

  function show(options: SearchOption[], message = "") {
    found = options;
    list.replaceChildren(
      ...options.map(({ label, description }, index) => {
        const item = document.createElement("li");
        item.id = `${list.id}-${index}`;
        item.className = "kd-search-results__option";
        item.setAttribute("role", "option");
        const parts = [["label", label]];
        if (description) parts.push(["description", description]);
        for (const [part, text] of parts) {
          const line = document.createElement("span");
          line.className = `kd-search-results__${part}`;
          line.textContent = text!;
          item.append(line, " ");
        }
        return item;
      }),
    );
    list.hidden = !options.length;
    input.setAttribute("aria-expanded", String(options.length > 0));
    status.textContent = message;
    status.classList.toggle(
      "kd-search-results__status--empty",
      message !== "" && !options.length,
    );
    activate(0);
  }

  function search() {
    const { options, countText, emptyText } = props();
    const query = input.value.trim();
    const matches = findOptions(options, query);
    const text = matches.length
      ? (countText ?? searchResultsCount)
      : (emptyText ?? searchResultsEmpty);
    show(
      matches,
      query &&
        text
          .replace("{count}", () => String(matches.length))
          .replace("{query}", () => query),
    );
  }

  function pick(index: number) {
    const option = found[index];
    if (!option) return;
    input.value = option.label;
    show([]);
    choose(option.value);
  }

  input.addEventListener("input", search);
  input.addEventListener("blur", () => show([]));
  input.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    const { key } = event;
    if (key === "Escape") {
      // First closes the list, then empties the field
      if (!found.length) input.value = "";
      show([]);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      if (found.length) {
        const step = key === "ArrowDown" ? 1 : -1;
        activate((active + step + found.length) % found.length);
      } else search();
    } else if (key === "Enter" && found.length) pick(active);
    else return;
    event.preventDefault();
  });

  const indexOf = (event: Event) =>
    [...list.children].findIndex((item) => item.contains(event.target as Node));
  // Keeps the focus in the field, so the list stays open for the click
  list.addEventListener("pointerdown", (event) => event.preventDefault());
  list.addEventListener("mousedown", (event) => event.preventDefault());
  list.addEventListener("click", (event) => pick(indexOf(event)));
}
