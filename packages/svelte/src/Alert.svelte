<script lang="ts">
  import "@despokd/kd-design-system/css/alert.css";
  import {
    alertClass,
    alertLabels,
    alertRole,
    type AlertProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = AlertProps &
    HTMLAttributes<HTMLDivElement> & {
      /** The message: first what is the case, then what to do. */
      children?: Snippet;
    };

  let {
    variant = "info",
    label = alertLabels[variant],
    announce = false,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div
  role={alertRole({ variant, announce })}
  {...rest}
  class={[alertClass({ variant }), className]}
>
  <div class="kd-alert__label">{label}</div>
  <div class="kd-alert__text">{@render children?.()}</div>
</div>
