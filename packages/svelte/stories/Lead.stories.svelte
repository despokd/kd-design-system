<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Lead from "../src/Lead.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Lead",
    component: Lead,
    tags: ["autodocs"],
  });
</script>

<Story name="Default">Builds small things for the web.</Story>

<Story name="With Leading">
  {#snippet template(args)}
    <Lead {...args}>
      {#snippet leading()}★{/snippet}
      Builds small things for the web.
    </Lead>
  {/snippet}
</Story>

<Story name="Long Text">
  {#snippet template(args)}
    <Lead {...args}>
      {#snippet leading()}★{/snippet}
      A statement that is longer than it should be, to see how the text wraps next
      to the sign and keeps its place on a narrow screen.
    </Lead>
  {/snippet}
</Story>
