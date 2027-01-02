<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { topics } from "../../../stories/filter-group.js";
  import FilterGroup from "../src/FilterGroup.svelte";

  const { Story } = defineMeta({
    title: "Patterns/FilterGroup",
    component: FilterGroup,
    tags: ["autodocs"],
  });
</script>

<Story
  name="Default"
  args={{
    label: "Filter by topic",
    options: topics,
    unit: "entries",
    value: "",
  }}
/>
