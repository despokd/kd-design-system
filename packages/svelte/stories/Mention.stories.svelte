<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Mention from "../src/Mention.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Mention",
    component: Mention,
    tags: ["autodocs"],
  });
</script>

<Story name="Default" />

<Story
  name="Translated"
  args={{
    text: "Gestaltung inspiriert von der Anime-Serie",
    href: "https://de.wikipedia.org/wiki/Neon_Genesis_Evangelion",
    newTabLabel: "(öffnet einen neuen Tab)",
  }}
/>
