<script lang="ts">
  import "@despokd/kd-design-system/css/search-results.css";
  import {
    connectSearchResults,
    searchResultsCount,
    searchResultsEmpty,
    type SearchResultsProps,
  } from "@despokd/kd-design-system/shared";
  import { onMount } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = SearchResultsProps &
    Omit<HTMLAttributes<HTMLDivElement>, keyof SearchResultsProps> & {
      /** Gets the `value` of the chosen option. */
      onchoose?: (value: string) => void;
    };

  let {
    label,
    options,
    placeholder,
    countText = searchResultsCount,
    emptyText = searchResultsEmpty,
    onchoose,
    class: className,
    ...rest
  }: Props = $props();

  const id = $props.id();
  let field: HTMLElement;

  onMount(() =>
    connectSearchResults(
      field,
      () => ({ label, options, countText, emptyText }),
      (value) => onchoose?.(value),
    ),
  );
</script>

<div {...rest} class={["kd-search-results", className]}>
  <label class="kd-search-results__name" for={id}>{label}</label>
  <div class="kd-search-results__field" bind:this={field}>
    <input
      class="kd-search-results__input"
      {id}
      type="text"
      role="combobox"
      autocomplete="off"
      enterkeyhint="search"
      aria-autocomplete="list"
      aria-expanded="false"
      aria-controls="{id}-list"
      {placeholder}
    />
    <ul
      class="kd-search-results__list"
      id="{id}-list"
      role="listbox"
      aria-label={label}
      hidden
    ></ul>
    <p class="kd-search-results__status" role="status"></p>
  </div>
</div>
