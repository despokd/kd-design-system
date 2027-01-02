<script lang="ts">
  import "@despokd/kd-design-system/css/error-page.css";
  import {
    errorPageCode,
    type ErrorPageProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Title from "./Title.svelte";

  type Props = ErrorPageProps &
    HTMLAttributes<HTMLDivElement> & {
      /** What the visitor can do now, in one or two sentences. */
      children?: Snippet;
      /** Links as Buttons, first the one to the start page. */
      actions?: Snippet;
    };

  let {
    heading,
    code = errorPageCode,
    level = 1,
    class: className,
    children,
    actions,
    ...rest
  }: Props = $props();
</script>

<div {...rest} class={["kd-error-page", className]}>
  <p class="kd-error-page__display">
    <span class="kd-error-page__code">{code}</span>
  </p>
  <Title {level} size="section">{heading}</Title>
  {#if children}
    <div class="kd-error-page__text">{@render children()}</div>
  {/if}
  {#if actions}
    <div class="kd-error-page__actions">{@render actions()}</div>
  {/if}
</div>
