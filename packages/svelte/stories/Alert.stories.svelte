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

<Story name="Success" args={{ variant: "success" }}>
  Your message was sent.
</Story>

<Story name="Warning" args={{ variant: "warning" }}>
  This page is from 2019. It has not been checked since.
</Story>

<Story name="Critical" args={{ variant: "critical" }}>
  Your message was not sent. Try again, or write an email.
</Story>

<Story name="Translated" args={{ variant: "warning", label: "Warnung" }}>
  Diese Seite ist von 2019.
</Story>

<Story name="Announced" args={{ announce: true }}>
  This page is from 2019. It has not been checked since.
</Story>

<Story name="Announced Critical" args={{ variant: "critical", announce: true }}>
  Your message was not sent. Try again, or write an email.
</Story>
