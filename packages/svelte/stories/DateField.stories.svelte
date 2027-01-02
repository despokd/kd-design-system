<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";

  import DateField from "../src/DateField.svelte";

  const { Story } = defineMeta({
    title: "Patterns/DateField",
    component: DateField,
    tags: ["autodocs"],
    args: { label: "Start", value: "2024-03-14" },
  });
</script>

<Story name="Default" />

<Story
  name="Year Optional"
  args={{ yearOptional: true, value: "--02-29", hint: "Every year" }}
/>

<Story
  name="Limited"
  args={{ min: "2024-01-01", max: "2024-12-31", hint: "In 2024" }}
/>

<Story name="Empty" args={{ value: "" }} />
