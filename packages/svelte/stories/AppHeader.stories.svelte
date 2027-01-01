<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import AppHeader from "../src/AppHeader.svelte";
  import ThemeSwitch from "../src/ThemeSwitch.svelte";

  const { Story } = defineMeta({
    title: "Patterns/AppHeader",
    component: AppHeader,
    tags: ["autodocs"],
  });
</script>

<Story name="Default">Example</Story>

<Story name="With Actions">
  {#snippet template(args)}
    <AppHeader {...args}>
      Example
      {#snippet actions()}<ThemeSwitch />{/snippet}
    </AppHeader>
  {/snippet}
</Story>

<Story name="Minimal" args={{ minimal: true }}>
  {#snippet template(args)}
    <AppHeader {...args}>
      Example
      {#snippet actions()}<ThemeSwitch variant="dropdown" minimal />{/snippet}
    </AppHeader>
  {/snippet}
</Story>
