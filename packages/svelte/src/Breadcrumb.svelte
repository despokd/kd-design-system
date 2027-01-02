<script lang="ts">
  import "@despokd/kd-design-system/css/breadcrumb.css";
  import {
    breadcrumbLabel,
    type BreadcrumbProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";
  import Link from "./Link.svelte";

  let {
    items,
    label = breadcrumbLabel,
    class: className,
    ...rest
  }: BreadcrumbProps & HTMLAttributes<HTMLElement> = $props();
</script>

<nav {...rest} class={["kd-breadcrumb", className]} aria-label={label}>
  <ol class="kd-breadcrumb__items">
    {#each items as item, index (index)}
      <li class="kd-breadcrumb__item">
        {#if item.href === undefined}
          <span aria-current="page">{item.label}</span>
        {:else}
          <Link href={item.href} standalone>{item.label}</Link>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
