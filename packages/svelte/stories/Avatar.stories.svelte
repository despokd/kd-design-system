<script module lang="ts">
  import { defineMeta } from "@storybook/svelte-vite";
  import person from "../../../stories/person.svg";
  import Avatar from "../src/Avatar.svelte";

  const { Story } = defineMeta({
    title: "Primitives/Avatar",
    component: Avatar,
    tags: ["autodocs"],
  });
</script>

<Story name="Image" args={{ src: person, alt: "Alex Example" }} />

<Story name="Initials" args={{ initials: "AE", alt: "Alex Example" }} />

<Story name="Beside Name" args={{ initials: "AE", alt: "", size: "small" }} />

<Story
  name="Large"
  args={{ src: person, alt: "Alex Example", size: "large" }}
/>
