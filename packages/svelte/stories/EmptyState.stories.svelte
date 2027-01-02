<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Button from "../src/Button.svelte";
  import EmptyState from "../src/EmptyState.svelte";

  const { Story } = defineMeta({
    title: "Patterns/EmptyState",
    component: EmptyState,
    tags: ["autodocs"],
  });
</script>

{#snippet withActionsActions()}<Button href="#next">
    Create an entry
  </Button>{/snippet}

<Story name="Default" args={{ heading: "0 results" }}>
  No entry matches this filter.
</Story>

<Story
  name="With Actions"
  args={{ heading: "No entries yet", actions: withActionsActions }}
>
  Create one, or import a file.
</Story>

<Story name="Heading Only" args={{ heading: "0 results" }} />
