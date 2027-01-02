<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import {
    options,
    typeMatch,
    typeNoMatch,
  } from "../../../stories/search-results.js";
  import SearchResults from "../src/SearchResults.svelte";

  const { Story } = defineMeta({
    title: "Patterns/SearchResults",
    component: SearchResults,
    tags: ["autodocs"],
    args: { label: "Search entries", options },
  });
</script>

<Story name="Default" />

<Story name="Placeholder" args={{ placeholder: "Such as sketch" }} />

<Story name="With Results" play={typeMatch} />

<Story name="Without Results" play={typeNoMatch} />
