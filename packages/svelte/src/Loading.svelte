<script lang="ts">
  import "@despokd/kd-design-system/css/loading.css";
  import {
    loadingCells,
    loadingClass,
    loadingLabel,
    type LoadingProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    label = loadingLabel,
    size = "medium",
    class: className,
    ...rest
  }: LoadingProps & HTMLAttributes<HTMLDivElement> = $props();
</script>

<div {...rest} class={[loadingClass({ size }), className]} role="status">
  <span class="kd-loading__cells" aria-hidden="true">
    {#each loadingCells as cell (cell)}
      <span class="kd-loading__cell" style:--kd-cell={cell}></span>
    {/each}
  </span>
  <span>{label}</span>
</div>
