<script lang="ts">
  import "@despokd/kd-design-system/css/floating-bar.css";
  import { floatingBarClass } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = HTMLAttributes<HTMLElement> & {
    /** Navigation and controls, such as standalone Links and a ThemeSwitch. */
    children?: Snippet;
  };

  let { class: className, children, ...rest }: Props = $props();
</script>

<div {...rest} class={[floatingBarClass, className]}>
  {@render children?.()}
</div>
