<script lang="ts">
  import "@despokd/kd-design-system/css/readout.css";
  import type { ReadoutProps } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = ReadoutProps &
    HTMLAttributes<HTMLDivElement> & {
      /** The statement, one or two sentences. */
      children?: Snippet;
      /** Decoration in front of the text, such as an emoji. Hidden from screen readers. */
      leading?: Snippet;
    };

  let { label, class: className, leading, children, ...rest }: Props = $props();
</script>

<div {...rest} class={["kd-readout", className]}>
  <div class="kd-readout__screen">
    {#if label !== undefined}
      <p class="kd-readout__label">{label}</p>
    {/if}
    <p class="kd-readout__text">
      {#if leading}
        <span class="kd-readout__leading" aria-hidden="true">
          {@render leading()}
        </span>
      {/if}
      <span>{@render children?.()}</span>
    </p>
  </div>
</div>
