<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import person from "../../../stories/person.svg";
  import Button from "../src/Button.svelte";
  import Tag from "../src/Tag.svelte";
  import Tile from "../src/Tile.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Tile",
    component: Tile,
    tags: ["autodocs"],
  });
</script>

{#snippet title()}Example A{/snippet}
{#snippet media()}<img src={person} alt="" />{/snippet}
{#snippet meta()}
  <Tag>2 to 8 people</Tag>
  <Tag strong>New</Tag>
{/snippet}
{#snippet actions()}<Button>Open Example A</Button>{/snippet}
{#snippet longTitle()}
  AVeryLongTitleWithoutAnySpaceThatHasToBreakSomewhereOnANarrowScreen
{/snippet}

<Story name="Default" args={{ title }}>
  A short description in one sentence.
</Story>

<Story name="Everything" args={{ title, media, meta, actions }}>
  A short description in one sentence.
</Story>

<Story
  name="Highlighted"
  args={{ title, media, meta, actions, highlighted: true }}
>
  A short description in one sentence.
</Story>

<Story name="Title Only" args={{ title }} />

<Story name="Long Text" args={{ title: longTitle }}>
  A description that is much longer than usual, because someone had a lot to say
  about this entry and did not want to leave anything out.
</Story>
