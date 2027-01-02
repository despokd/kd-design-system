<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Tag from "../src/Tag.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Tag",
    component: Tag,
    tags: ["autodocs"],
  });
</script>

<Story name="Default">2 to 8 people</Story>

<Story name="Strong" args={{ strong: true }}>Recommended</Story>

<Story name="Long Text">
  A tag that is much longer than usual and needs several lines on a phone
</Story>
