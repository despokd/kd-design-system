<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import LinkPage from "./LinkPage.svelte";

  const { Story } = defineMeta({
    title: "Recipes/LinkPage",
    component: LinkPage,
    parameters: { layout: "fullscreen" },
  });
</script>

<Story name="Start" />

<Story name="Text" args={{ text: true }} />
