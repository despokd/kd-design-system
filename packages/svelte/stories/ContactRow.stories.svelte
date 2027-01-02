<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import ContactRow from "./ContactRow.svelte";

  const { Story } = defineMeta({
    title: "Recipes/ContactRow",
    component: ContactRow,
  });
</script>

<Story name="Default" />
