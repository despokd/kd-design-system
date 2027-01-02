<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Loading from "../src/Loading.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Loading",
    component: Loading,
    tags: ["autodocs"],
  });
</script>

<Story name="Default" />

<Story name="Small" args={{ size: "small", label: "Sending" }} />
