<script lang="ts">
  import "@despokd/kd-design-system/css/lead.css";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLParagraphElement> & {
    /** The statement, one or two sentences. */
    children?: Snippet;
    /** Decoration in front of the text, such as an emoji. Hidden from screen readers. */
    leading?: Snippet;
  };

  let { class: className, leading, children, ...rest }: Props = $props();
</script>

<p {...rest} class={["kd-lead", className]}>
  {#if leading}
    <span class="kd-lead__leading" aria-hidden="true">{@render leading()}</span>
  {/if}
  <span class="kd-lead__text">{@render children?.()}</span>
</p>
