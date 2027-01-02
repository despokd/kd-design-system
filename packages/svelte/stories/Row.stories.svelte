<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { bin } from "../../../stories/icons.js";
  import Avatar from "../src/Avatar.svelte";
  import IconButton from "../src/IconButton.svelte";
  import Row from "../src/Row.svelte";
  import Icon from "./Icon.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Row",
    component: Row,
    tags: ["autodocs"],
    args: { level: 2 },
  });
</script>

<Story name="Default">
  {#snippet template(args)}
    <Row {...args}>
      {#snippet media()}<Avatar initials="E3" alt="" size="small" />{/snippet}
      {#snippet title()}Entry 3{/snippet}
      {#snippet meta()}Changed yesterday{/snippet}
      <span>12 pages</span><span>Draft</span>
      {#snippet actions()}
        <IconButton variant="quiet" label="Delete entry 3">
          <Icon svg={bin} />
        </IconButton>
      {/snippet}
    </Row>
  {/snippet}
</Story>

<Story name="Title Only">
  {#snippet template(args)}
    <Row {...args}>
      {#snippet title()}Entry 3{/snippet}
    </Row>
  {/snippet}
</Story>
