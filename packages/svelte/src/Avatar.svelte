<script lang="ts">
  import "@despokd/kd-design-system/css/avatar.css";
  import {
    avatarClass,
    type AvatarProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    src,
    alt,
    initials,
    size = "medium",
    class: className,
    ...rest
  }: AvatarProps & HTMLAttributes<HTMLSpanElement> = $props();

  const classes = $derived([avatarClass({ size }), className]);
</script>

{#if src}
  <span {...rest} class={classes}>
    <img class="kd-avatar__image" {src} {alt} />
  </span>
{:else if alt}
  <span {...rest} class={classes} role="img" aria-label={alt}>{initials}</span>
{:else}
  <span {...rest} class={classes} aria-hidden="true">{initials}</span>
{/if}
