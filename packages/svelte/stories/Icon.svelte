<script lang="ts">
  let { svg }: { svg: string } = $props();
</script>

<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own icons -->
{@html svg}
