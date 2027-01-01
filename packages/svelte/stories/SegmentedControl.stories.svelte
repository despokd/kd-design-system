<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { languages, views } from "../../../stories/segmented-control.js";
  import SegmentedControl from "../src/SegmentedControl.svelte";

  const { Story } = defineMeta({
    title: "Patterns/SegmentedControl",
    component: SegmentedControl,
    tags: ["autodocs"],
    args: { label: "View", options: views, value: "list" },
  });
</script>

<Story name="Default" />

<Story
  name="Abbreviated"
  args={{ label: "Language", options: languages, value: "en" }}
/>

<Story
  name="Minimal"
  args={{ label: "Language", options: languages, value: "en", minimal: true }}
/>
