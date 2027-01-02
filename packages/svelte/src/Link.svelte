<script lang="ts">
  import "@despokd/kd-design-system/css/link.css";
  import {
    linkClass,
    newTabLabel as defaultLabel,
    type LinkProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAnchorAttributes } from "svelte/elements";

  let {
    href,
    target,
    newTabLabel = defaultLabel,
    standalone = false,
    plain = false,
    current = false,
    class: className,
    children,
    ...rest
  }: LinkProps & Omit<HTMLAnchorAttributes, keyof LinkProps> = $props();
</script>

<a
  aria-current={current ? "page" : undefined}
  {...rest}
  {href}
  {target}
  class={[linkClass({ standalone, plain }), className]}
>
  {@render children?.()}{#if target === "_blank"}<span class="kd-link__hint">
      {` ${newTabLabel}`}
    </span>{/if}
</a>
