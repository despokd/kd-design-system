<script lang="ts">
  import "@despokd/kd-design-system/css/article.css";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    class: className,
    children,
    ...rest
  }: HTMLAttributes<HTMLElement> = $props();
</script>

<article {...rest} class={["kd-article", className]}>
  {@render children?.()}
</article>
