<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Button from "../src/Button.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Button",
    component: Button,
    tags: ["autodocs"],
  });
</script>

<Story name="Primary" args={{ variant: "primary" }}>Send message</Story>

<Story name="Secondary" args={{ variant: "secondary" }}>Copy code</Story>

<Story name="Quiet" args={{ variant: "quiet" }}>Show details</Story>

<Story name="Danger" args={{ variant: "danger" }}>Delete entry</Story>

<Story name="Large" args={{ size: "large" }}>Start game</Story>

<Story name="Disabled" args={{ disabled: true }}>Save changes</Story>

<Story name="With Leading" args={{ variant: "secondary" }}>
  {#snippet template(args)}
    <Button {...args}>
      {#snippet leading()}01{/snippet}
      Open project
    </Button>
  {/snippet}
</Story>

<Story
  name="Full Width"
  args={{ variant: "secondary", size: "large", fullWidth: true }}
>
  {#snippet template(args)}
    <Button {...args}>
      {#snippet leading()}01{/snippet}
      Open project
    </Button>
  {/snippet}
</Story>

<Story name="As Link" args={{ variant: "secondary", href: "#projects" }}>
  View projects
</Story>

<Story name="Long Text">
  Send this unusually long message to everyone who is on the list right now
</Story>
