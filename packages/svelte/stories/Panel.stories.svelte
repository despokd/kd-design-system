<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Panel from "../src/Panel.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Panel",
    component: Panel,
    tags: ["autodocs"],
  });
</script>

<Story name="Default">The frame holds what matters most in this place.</Story>

<Story name="Success" args={{ variant: "success" }}>
  Everything is up and running.
</Story>
