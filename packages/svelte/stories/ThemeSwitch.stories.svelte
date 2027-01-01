<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import ThemeSwitch from "../src/ThemeSwitch.svelte";

  const { Story } = defineMeta({
    title: "Patterns/ThemeSwitch",
    component: ThemeSwitch,
    tags: ["autodocs"],
  });
</script>

<Story name="Default" />

<Story name="Dropdown" args={{ variant: "dropdown" }} />

<Story name="Minimal" args={{ minimal: true }} />

<Story name="Minimal Dropdown" args={{ variant: "dropdown", minimal: true }} />

<Story
  name="Translated"
  args={{
    label: "Farbschema",
    labels: { system: "System", dark: "Dunkel", light: "Hell" },
  }}
/>
