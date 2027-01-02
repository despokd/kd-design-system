<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Link from "../src/Link.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Link",
    component: Link,
    tags: ["autodocs"],
  });
</script>

<Story name="Default" args={{ href: "#projects" }}>All projects</Story>

<Story name="New Tab" args={{ href: "https://example.com", target: "_blank" }}>
  Source code
</Story>

<Story name="Standalone" args={{ href: "#imprint", standalone: true }}>
  Imprint
</Story>

<Story
  name="Current"
  args={{ href: "#imprint", standalone: true, current: true }}
>
  Imprint
</Story>

<Story name="Plain" args={{ href: "#articles", standalone: true, plain: true }}>
  Articles
</Story>
