<script lang="ts">
  import "@despokd/kd-design-system/css/panel.css";
  import {
    panelClass,
    type PanelProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = PanelProps &
    HTMLAttributes<HTMLDivElement> & {
      /** What matters most in this place. Set `--kd-panel-space` to `0` for an image that reaches the edge. */
      children?: Snippet;
    };

  let {
    variant = "accent",
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={[panelClass({ variant }), className]}>
  <div class="kd-panel__body">{@render children?.()}</div>
</div>
