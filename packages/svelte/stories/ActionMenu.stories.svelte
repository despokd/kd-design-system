<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { bin, plus, upload } from "../../../stories/icons.js";
  import ActionMenu from "../src/ActionMenu.svelte";
  import Button from "../src/Button.svelte";
  import Icon from "./Icon.svelte";

  const { Story } = defineMeta({
    title: "Patterns/ActionMenu",
    component: ActionMenu,
    tags: ["autodocs"],
    args: { label: "Manage entries" },
  });
</script>

<Story name="Default">
  <Button fullWidth variant="secondary">
    {#snippet leading()}<Icon svg={plus} />{/snippet}
    Add entry
  </Button>
  <Button fullWidth variant="secondary">
    {#snippet leading()}<Icon svg={upload} />{/snippet}
    Import entries
  </Button>
  <Button fullWidth variant="danger">
    {#snippet leading()}<Icon svg={bin} />{/snippet}
    Delete all entries
  </Button>
</Story>
