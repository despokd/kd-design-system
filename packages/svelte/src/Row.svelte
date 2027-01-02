<script lang="ts">
  import "@despokd/kd-design-system/css/row.css";
  import {
    rowClass,
    rowTitleTag,
    type RowProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = RowProps &
    Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
      /** What the row is about. */
      title?: Snippet;
      /** In front of the title, such as a small Avatar. */
      media?: Snippet;
      /** A short line below the title. */
      meta?: Snippet;
      /** More details, side by side. They move below the title when the row is narrow. */
      children?: Snippet;
      /** Buttons at the end. Their labels name the row, such as "Delete entry 3". */
      actions?: Snippet;
    };

  let {
    level,
    class: className,
    title,
    media,
    meta,
    children,
    actions,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={[rowClass, className]}>
  {#if media}<div class="kd-row__media">{@render media()}</div>{/if}
  <div class="kd-row__text">
    <svelte:element this={rowTitleTag({ level })} class="kd-row__title">
      {@render title?.()}
    </svelte:element>
    {#if meta}<div class="kd-row__meta">{@render meta()}</div>{/if}
  </div>
  {#if children}<div class="kd-row__details">{@render children()}</div>{/if}
  {#if actions}<div class="kd-row__actions">{@render actions()}</div>{/if}
</div>
