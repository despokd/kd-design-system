<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { footerLinks } from "../../../stories/recipes/link-page.js";
  import Footer from "../src/Footer.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Footer",
    component: Footer,
    tags: ["autodocs"],
  });
</script>

<Story name="Default" args={{ links: footerLinks }} />

<Story name="With Text" args={{ links: footerLinks }}>
  Made by Alex Example
</Story>

<Story name="Minimal" args={{ links: footerLinks, minimal: true }} />
