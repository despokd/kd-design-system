<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Alert from "../src/Alert.svelte";

  const { Story } = defineMeta({
    title: "Patterns/Alert",
    component: Alert,
    tags: ["autodocs"],
  });
</script>

<Story name="Default">
  This page is from 2019. It has not been checked since.
</Story>

<Story name="Danger" args={{ variant: "danger" }}>
  Your message was not sent. Try again, or write an email.
</Story>

<Story name="Announced" args={{ announce: true }}>
  This page is from 2019. It has not been checked since.
</Story>

<Story name="Announced Danger" args={{ variant: "danger", announce: true }}>
  Your message was not sent. Try again, or write an email.
</Story>
