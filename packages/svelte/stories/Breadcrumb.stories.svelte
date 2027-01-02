<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { longWay, way } from "../../../stories/breadcrumb.js";
  import Breadcrumb from "../src/Breadcrumb.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Breadcrumb",
    component: Breadcrumb,
    tags: ["autodocs"],
  });
</script>

<Story name="Default" args={{ items: way }} />

<Story name="Long Text" args={{ items: longWay }} />
