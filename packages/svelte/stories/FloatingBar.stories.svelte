<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import FloatingBar from "../src/FloatingBar.svelte";
  import Link from "../src/Link.svelte";
  import ThemeSwitch from "../src/ThemeSwitch.svelte";

  const { Story } = defineMeta({
    title: "Patterns/FloatingBar",
    component: FloatingBar,
    tags: ["autodocs"],
    // In a frame of its own, because it sticks to the window
    parameters: { docs: { story: { inline: false, height: "12rem" } } },
  });
</script>

<Story name="Default">
  <ThemeSwitch variant="dropdown" minimal />
  <Link href="#imprint" standalone current>Imprint</Link>
  <Link href="#privacy" standalone>Privacy</Link>
  <Link href="https://example.com" target="_blank" standalone>Source code</Link>
</Story>
