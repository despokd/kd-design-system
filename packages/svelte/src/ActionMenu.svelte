<script lang="ts">
  import "@despokd/kd-design-system/css/action-menu.css";
  import {
    actionMenuClass,
    dismissDisclosure,
    type ActionMenuProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLDetailsAttributes } from "svelte/elements";

  type Props = ActionMenuProps &
    HTMLDetailsAttributes & {
      /** Full-width Buttons, each with an icon in `leading`. One that deletes comes last. */
      children?: Snippet;
    };

  let { label, class: className, children, ...rest }: Props = $props();

  let details: HTMLDetailsElement;
  $effect(() => dismissDisclosure(details, { closeOnAction: true }));
</script>

<details {...rest} bind:this={details} class={[actionMenuClass, className]}>
  <summary class="kd-action-menu__toggle" aria-label={label} title={label}
  ></summary>
  <div class="kd-action-menu__list">{@render children?.()}</div>
</details>
