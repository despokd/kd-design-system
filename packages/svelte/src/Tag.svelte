<script lang="ts">
  import "@despokd/kd-design-system/css/tag.css";
  import { tagClass, type TagProps } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = TagProps &
    HTMLAttributes<HTMLSpanElement> & {
      /** One to three words. */
      children?: Snippet;
    };

  let { strong = false, class: className, children, ...rest }: Props = $props();
</script>

<span {...rest} class={[tagClass({ strong }), className]}>
  {@render children?.()}
</span>
