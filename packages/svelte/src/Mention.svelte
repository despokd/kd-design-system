<script lang="ts">
  import "@despokd/kd-design-system/css/mention.css";
  import {
    inspiration,
    type MentionProps,
  } from "@despokd/kd-design-system/shared";
  import type { HTMLAttributes } from "svelte/elements";
  import Link from "./Link.svelte";

  let {
    text = inspiration.text,
    href = inspiration.href,
    newTabLabel,
    class: className,
    ...rest
  }: MentionProps & HTMLAttributes<HTMLParagraphElement> = $props();
</script>

<p {...rest} class={["kd-mention", className]}>
  {text}
  <Link {href} target="_blank" {newTabLabel}>
    <span lang="en">{inspiration.name}</span>
  </Link>
</p>
