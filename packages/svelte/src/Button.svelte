<script lang="ts">
  import "@despokd/kd-design-system/css/button.css";
  import {
    buttonClass,
    type ButtonProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type Native = Omit<
    HTMLButtonAttributes & HTMLAnchorAttributes,
    keyof ButtonProps
  >;
  type Props = ButtonProps &
    Native & {
      /** Short text or icon in front of the label. Text becomes part of the accessible name. */
      leading?: Snippet;
      children?: Snippet;
    };

  let {
    variant = "primary",
    size = "medium",
    fullWidth = false,
    href,
    type = "button",
    disabled = false,
    class: className,
    leading,
    children,
    ...rest
  }: Props = $props();

  const classes = $derived([
    buttonClass({ variant, size, fullWidth }),
    className,
  ]);
</script>

{#snippet content()}
  {#if leading}<span class="kd-button__leading">{@render leading()}</span>{/if}
  {@render children?.()}
{/snippet}

{#if href !== undefined}
  <a {...rest} {href} class={classes}>{@render content()}</a>
{:else}
  <button {...rest} {type} {disabled} class={classes}>
    {@render content()}
  </button>
{/if}
