<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Readout from "../src/Readout.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Readout",
    component: Readout,
    tags: ["autodocs"],
    args: { label: "Motto" },
  });
</script>

<Story name="Default">Builds small things for the web.</Story>

<Story name="Without Label" args={{ label: undefined }}>
  Builds small things for the web.
</Story>

<Story name="With Leading">
  {#snippet template(args)}
    <Readout {...args}>
      {#snippet leading()}★{/snippet}
      Builds small things for the web.
    </Readout>
  {/snippet}
</Story>

<Story name="Long Text">
  {#snippet template(args)}
    <Readout {...args}>
      {#snippet leading()}★{/snippet}
      A statement that is longer than it should be, to see how the text wraps next
      to the sign and keeps its place on a narrow screen.
    </Readout>
  {/snippet}
</Story>
