<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import { mail, plus } from "../../../stories/icons.js";
  import Button from "../src/Button.svelte";
  import FieldGroup from "../src/FieldGroup.svelte";
  import TextField from "../src/TextField.svelte";
  import Icon from "./Icon.svelte";

  const { Story } = defineMeta({
    title: "Patterns/FieldGroup",
    component: FieldGroup,
    tags: ["autodocs"],
    args: { label: "Email" },
  });
</script>

{#snippet add()}
  <Button variant="quiet">
    {#snippet leading()}<Icon svg={plus} />{/snippet}
    Add email
  </Button>
{/snippet}

<Story name="Default">
  {#snippet template(args)}
    <FieldGroup {...args} actions={add}>
      {#snippet leading()}<Icon svg={mail} />{/snippet}
      <TextField label="Address 1" value="alex@example.org" />
      <TextField label="Address 2" value="office@example.org" />
    </FieldGroup>
  {/snippet}
</Story>

<Story name="Empty">
  {#snippet template(args)}
    <FieldGroup {...args} actions={add}>
      {#snippet leading()}<Icon svg={mail} />{/snippet}
    </FieldGroup>
  {/snippet}
</Story>
