<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";

  import TextField from "../src/TextField.svelte";

  const { Story } = defineMeta({
    title: "Primitives/TextField",
    component: TextField,
    tags: ["autodocs"],
    args: { label: "Email address" },
  });
</script>

<Story name="Default" />

<Story name="With Hint" args={{ hint: "Only used to answer you." }} />

<Story
  name="Invalid"
  args={{ value: "alex@", error: "The part after the @ is missing." }}
/>

<Story name="Multiline" args={{ label: "Message", multiline: true }} />

<Story name="Disabled" args={{ value: "alex@example.com", disabled: true }} />

<Story
  name="Long Text"
  args={{
    label: "Name of the person or organisation the invoice is addressed to",
    hint: "As written in the contract, with the legal form and without abbreviations.",
    value: "Donaudampfschifffahrtsgesellschaft",
  }}
/>
