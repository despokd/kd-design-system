<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import FormDialog from "./FormDialog.svelte";

  const { Story } = defineMeta({
    title: "Recipes/FormDialog",
    component: FormDialog,
  });
</script>

<Story name="Default" />
