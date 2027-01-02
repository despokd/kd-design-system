<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import GameTile from "./GameTile.svelte";

  const { Story } = defineMeta({
    title: "Recipes/GameTile",
    component: GameTile,
  });
</script>

<Story name="Default" />
