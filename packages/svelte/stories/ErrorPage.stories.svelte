<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import Button from "../src/Button.svelte";
  import ErrorPage from "../src/ErrorPage.svelte";

  const { Story } = defineMeta({
    title: "Patterns/ErrorPage",
    component: ErrorPage,
    tags: ["autodocs"],
  });
</script>

{#snippet defaultActions()}<Button href="#next">
    Go to the start page
  </Button>{/snippet}

<Story
  name="Default"
  args={{ heading: "This page does not exist", actions: defaultActions }}
>
  The address may be mistyped, or the page has moved.
</Story>

<Story
  name="Other Code"
  args={{ heading: "The server does not answer", code: "503" }}
>
  Try again in a few minutes.
</Story>
