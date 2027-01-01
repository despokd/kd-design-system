<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { views } from "../../../stories/switch.js";
  import Switch from "../src/Switch.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Switch",
    component: Switch,
    tags: ["autodocs"],
    args: { label: "View", options: views, value: "list" },
  });
</script>

<Story name="Default" />

<Story name="Dropdown" args={{ variant: "dropdown" }} />

<Story name="Minimal" args={{ minimal: true }} />

<Story name="Minimal Dropdown" args={{ variant: "dropdown", minimal: true }} />
