<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Toast from "../src/Toast.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Toast",
    component: Toast,
    tags: ["autodocs"],
    args: { message: "Entry 3 saved", open: true, duration: 0 },
  });
</script>

<Story name="Default" />

<Story name="Closes By Itself" args={{ duration: 1000 }} />

<Story
  name="Long Text"
  args={{
    message:
      "The entry “Donaudampfschifffahrtsgesellschaft” and its 12 attachments were saved",
  }}
/>
