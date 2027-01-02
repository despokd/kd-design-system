<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import code from "../../../stories/code.html?raw";
  import html from "../../../stories/article.html?raw";
  import Article from "../src/Article.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Article",
    component: Article,
    tags: ["autodocs"],
  });
</script>

<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
<Story name="Default">{@html html}</Story>

<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
<Story name="Code">{@html code}</Story>
