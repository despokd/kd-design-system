<script lang="ts">
  import "@despokd/kd-design-system/css/tile.css";
  import { tileClass, type TileProps } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = TileProps &
    Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
      /** An image at the top, which fills the width. Set `--kd-tile-media` for the colour behind it. */
      media?: Snippet;
      /** Inside the heading. */
      title: Snippet;
      /** A short text. */
      children?: Snippet;
      /** Facts, such as Tags. */
      meta?: Snippet;
      /** Buttons at the bottom. Their names say what they apply to: "Delete entry 3". */
      actions?: Snippet;
    };

  let {
    level = 3,
    highlighted = false,
    class: className,
    media,
    title,
    children,
    meta,
    actions,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={[tileClass({ highlighted }), className]}>
  {#if media}<div class="kd-tile__media">{@render media()}</div>{/if}
  <svelte:element this={`h${level}`} class="kd-tile__title">
    {@render title()}
  </svelte:element>
  {#if children}<div class="kd-tile__text">{@render children()}</div>{/if}
  {#if meta}<div class="kd-tile__meta">{@render meta()}</div>{/if}
  {#if actions}<div class="kd-tile__actions">{@render actions()}</div>{/if}
</div>
