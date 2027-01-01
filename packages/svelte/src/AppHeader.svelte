<script lang="ts">
  import "@despokd/kd-design-system/css/app-header.css";
  import {
    appHeaderClass,
    appHeaderDefaults,
    type AppHeaderProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = AppHeaderProps &
    HTMLAttributes<HTMLElement> & {
      /** The site's name, inside the link to the start page. */
      children?: Snippet;
      /** Controls at the end, such as a ThemeSwitch. */
      actions?: Snippet;
    };

  let {
    homeHref = appHeaderDefaults.homeHref,
    skipLabel = appHeaderDefaults.skipLabel,
    skipHref = appHeaderDefaults.skipHref,
    minimal = false,
    class: className,
    children,
    actions,
    ...rest
  }: Props = $props();
</script>

<header {...rest} class={[appHeaderClass({ minimal }), className]}>
  <a class="kd-app-header__skip" href={skipHref}>{skipLabel}</a>
  <a class="kd-app-header__home" href={homeHref}>{@render children?.()}</a>
  {#if actions}
    <div class="kd-app-header__actions">{@render actions()}</div>
  {/if}
</header>
