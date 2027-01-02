<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { kinds } from "../../../stories/fields.js";
  import MultiSelect from "../src/MultiSelect.svelte";

  const { Story } = defineMeta({
    title: "Patterns/MultiSelect",
    component: MultiSelect,
    tags: ["autodocs"],
    args: { label: "Kind", options: kinds, value: ["main", "work"] },
  });
</script>

<Story name="Default" />

<Story name="Empty" args={{ value: [] }} />
