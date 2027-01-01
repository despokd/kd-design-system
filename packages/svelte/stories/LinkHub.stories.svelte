<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { links, longLinks } from "../../../stories/link-hub.js";
  import person from "../../../stories/person.svg";
  import Avatar from "../src/Avatar.svelte";
  import LinkHub from "../src/LinkHub.svelte";

  const { Story } = defineMeta({
    title: "Patterns/LinkHub",
    component: LinkHub,
    tags: ["autodocs"],
    args: { links },
  });
</script>

{#snippet hub(args: { links: typeof links })}
  <LinkHub {...args}>
    {#snippet media()}
      <Avatar src={person} alt="Alex Example" size="fill" />
    {/snippet}
  </LinkHub>
{/snippet}

<Story name="Default" template={hub} />

<Story name="Long Text" args={{ links: longLinks }} template={hub} />
