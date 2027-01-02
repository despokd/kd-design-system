<script lang="ts">
  import "@despokd/kd-design-system/css/icon-button.css";
  import {
    iconButtonClass,
    type IconButtonProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type Native = Omit<
    HTMLButtonAttributes & HTMLAnchorAttributes,
    keyof IconButtonProps
  >;
  type Props = IconButtonProps &
    Native & {
      /** The icon, an `svg` of 20px with `aria-hidden="true"`. */
      children?: Snippet;
    };

  let {
    label,
    variant = "secondary",
    href,
    type = "button",
    disabled = false,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const shared = $derived({
    ...rest,
    class: [iconButtonClass({ variant }), className],
    "aria-label": label,
    title: label,
  });
</script>

{#if href !== undefined}
  <a {...shared} {href}>{@render children?.()}</a>
{:else}
  <button {...shared} {type} {disabled}>{@render children?.()}</button>
{/if}
