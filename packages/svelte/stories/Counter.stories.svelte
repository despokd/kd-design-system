<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Counter from "../src/Counter.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Counter",
    component: Counter,
    tags: ["autodocs"],
  });
</script>

<Story
  name="Default"
  args={{ value: 1736, label: "days since the first release" }}
/>

<Story
  name="All Digits"
  args={{ value: 1234567890, label: "every digit once" }}
/>
