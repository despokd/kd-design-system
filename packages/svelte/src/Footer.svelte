<script lang="ts">
  import "@despokd/kd-design-system/css/footer.css";
  import {
    footerClass,
    type FooterProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Link from "./Link.svelte";

  type Props = FooterProps &
    HTMLAttributes<HTMLElement> & {
      /** Short text in front of the links. */
      children?: Snippet;
    };

  let {
    links = [],
    newTabLabel,
    minimal = false,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<footer {...rest} class={[footerClass({ minimal }), className]}>
  {@render children?.()}
  {#if links.length}
    <ul class="kd-footer__links">
      {#each links as { label, ...link } (link.href)}
        <li><Link {...link} {newTabLabel} standalone>{label}</Link></li>
      {/each}
    </ul>
  {/if}
</footer>
