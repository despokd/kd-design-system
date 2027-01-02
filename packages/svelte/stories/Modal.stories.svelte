<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Modal from "../src/Modal.svelte";
  import ModalDemo from "./ModalDemo.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Modal",
    component: Modal,
    tags: ["autodocs"],
    args: { heading: "Delete entry?" },
  });
</script>

{#snippet demo({
  heading,
  size,
  open,
}: {
  heading: string;
  size?: "medium" | "large";
  open?: boolean;
})}
  <ModalDemo {heading} {size} {open} />
{/snippet}

<Story name="Question" template={demo} />

<Story
  name="Long Text"
  args={{ heading: "Imprint", size: "large" }}
  template={demo}
/>

<!-- Not on the docs page, where they would cover everything -->
<Story
  name="Question Open"
  args={{ open: true }}
  tags={["!autodocs"]}
  template={demo}
/>

<Story
  name="Long Text Open"
  args={{ heading: "Imprint", size: "large", open: true }}
  tags={["!autodocs"]}
  template={demo}
/>
