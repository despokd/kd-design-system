<script lang="ts">
  import type { ModalProps } from "@despokd/kd-design-system/shared";
  import html from "../../../stories/article.html?raw";
  import { Article, Button, Modal } from "../src/index.js";

  let {
    heading,
    size,
    open = false,
  }: ModalProps & { open?: boolean } = $props();
</script>

{#snippet answers()}
  <Button variant="secondary" onclick={() => (open = false)}>Keep entry</Button>
  <Button variant="danger" onclick={() => (open = false)}>Delete entry</Button>
{/snippet}

<Button onclick={() => (open = true)}>Open dialog</Button>
<Modal
  bind:open
  {heading}
  {size}
  actions={size === "large" ? undefined : answers}
>
  {#if size === "large"}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own file -->
    <Article>{@html html}</Article>
  {:else}
    The entry cannot be restored.
  {/if}
</Modal>
