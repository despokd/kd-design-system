<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import page from "../../../stories/embed.html?url&no-inline";
  import Button from "../src/Button.svelte";
  import EmbedFrame from "../src/EmbedFrame.svelte";

  const { Story } = defineMeta({
    title: "Patterns/EmbedFrame",
    component: EmbedFrame,
    tags: ["autodocs"],
  });
</script>

{#snippet title()}example.com{/snippet}
{#snippet actions()}
  <Button variant="secondary">Copy link</Button>
  <Button variant="secondary">Close page</Button>
{/snippet}

<Story
  name="Default"
  args={{ src: page, label: "Example page", title, actions }}
>
  The privacy policy of example.com applies to this page.
</Story>
