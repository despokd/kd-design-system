<script lang="ts">
  import "@despokd/kd-design-system/css/title.css";
  import {
    titleClass,
    type TitleProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    level = 2,
    size = "medium",
    class: className,
    children,
    ...rest
  }: TitleProps & HTMLAttributes<HTMLHeadingElement> = $props();
</script>

<svelte:element
  this={`h${level}`}
  {...rest}
  class={[titleClass({ size }), className]}
>
  {@render children?.()}
</svelte:element>
