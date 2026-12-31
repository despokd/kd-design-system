<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import {
    buttonArgTypes,
    buttonStories as stories,
    type ButtonStory,
  } from "../../../stories/button.js";
  import Button from "../src/Button.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Button",
    component: Button,
    tags: ["autodocs"],
    argTypes: buttonArgTypes,
  });
</script>

{#snippet button(story: ButtonStory, args: object)}
  {#if story.leading}
    <Button {...args}>
      {#snippet leading()}{story.leading}{/snippet}{story.label}
    </Button>
  {:else}
    <Button {...args}>{story.label}</Button>
  {/if}
{/snippet}

<Story name="Primary" args={stories.primary.args}>
  {#snippet template(args)}{@render button(stories.primary, args)}{/snippet}
</Story>

<Story name="Secondary" args={stories.secondary.args}>
  {#snippet template(args)}{@render button(stories.secondary, args)}{/snippet}
</Story>

<Story name="Quiet" args={stories.quiet.args}>
  {#snippet template(args)}{@render button(stories.quiet, args)}{/snippet}
</Story>

<Story name="Danger" args={stories.danger.args}>
  {#snippet template(args)}{@render button(stories.danger, args)}{/snippet}
</Story>

<Story name="Large" args={stories.large.args}>
  {#snippet template(args)}{@render button(stories.large, args)}{/snippet}
</Story>

<Story name="Disabled" args={stories.disabled.args}>
  {#snippet template(args)}{@render button(stories.disabled, args)}{/snippet}
</Story>

<Story name="With Leading" args={stories.withLeading.args}>
  {#snippet template(args)}{@render button(stories.withLeading, args)}{/snippet}
</Story>

<Story name="As Link" args={stories.asLink.args}>
  {#snippet template(args)}{@render button(stories.asLink, args)}{/snippet}
</Story>

<Story name="Long Text" args={stories.longText.args}>
  {#snippet template(args)}{@render button(stories.longText, args)}{/snippet}
</Story>
