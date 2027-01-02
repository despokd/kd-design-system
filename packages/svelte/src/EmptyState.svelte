<script lang="ts">
  import "@despokd/kd-design-system/css/empty-state.css";
  import type { EmptyStateProps } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = EmptyStateProps &
    HTMLAttributes<HTMLDivElement> & {
      /** Why it is empty, or how to fill it, in one sentence. */
      children?: Snippet;
      /** Buttons for the next step. */
      actions?: Snippet;
    };

  let {
    heading,
    level = 2,
    class: className,
    children,
    actions,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={["kd-empty-state", className]}>
  <svelte:element this={`h${level}`} class="kd-empty-state__heading">
    {heading}
  </svelte:element>
  {#if children}
    <div class="kd-empty-state__text">{@render children()}</div>
  {/if}
  {#if actions}
    <div class="kd-empty-state__actions">{@render actions()}</div>
  {/if}
</div>
