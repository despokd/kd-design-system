<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Title from "../src/Title.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Title",
    component: Title,
    tags: ["autodocs"],
  });
</script>

<Story name="Medium">Selected projects</Story>

<Story name="Small" args={{ level: 3, size: "small" }}>Contact</Story>

<Story name="Large" args={{ level: 1, size: "large" }}>Alex Example</Story>

<Story name="Long Text" args={{ level: 1 }}>
  Datenschutzerklärung und Nutzungsbedingungen
</Story>

<Story name="Section" args={{ size: "section" }}>Articles</Story>
