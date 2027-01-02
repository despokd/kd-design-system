<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { bin, mail } from "../../../stories/icons.js";
  import IconButton from "../src/IconButton.svelte";

  const { Story } = defineMeta({
    title: "Primitives/IconButton",
    component: IconButton,
    tags: ["autodocs"],
    args: { label: "Delete entry 3" },
  });
</script>

<Story name="Secondary">
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
  {@html bin}
</Story>

<Story name="Quiet" args={{ variant: "quiet" }}>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
  {@html bin}
</Story>

<Story name="Disabled" args={{ disabled: true }}>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
  {@html bin}
</Story>

<Story
  name="As Link"
  args={{ label: "Write an email", href: "mailto:mail@example.com" }}
>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
  {@html mail}
</Story>
