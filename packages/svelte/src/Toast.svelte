<script lang="ts">
  import "@despokd/kd-design-system/css/toast.css";
  import {
    runToast,
    toastCloseLabel,
    toastDuration,
    type ToastProps,
  } from "@despokd/kd-design-system/shared";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Props = ToastProps &
    HTMLAttributes<HTMLDivElement> & {
      /** Shows the message. The component has to be on the page before, so that screen readers notice it. */
      open?: boolean;
      /** One Button at most, for something that is also possible elsewhere. */
      actions?: Snippet;
    };

  let {
    message,
    open = $bindable(false),
    duration = toastDuration,
    closeLabel = toastCloseLabel,
    class: className,
    actions,
    ...rest
  }: Props = $props();

  let root = $state<HTMLDivElement>();
  const close = () => {
    open = false;
  };

  // Before the message goes, so that the focus can still be given back
  $effect.pre(() => {
    void message;
    if (open && root) return runToast(root, duration, close);
  });
</script>

<div {...rest} bind:this={root} class={["kd-toast", className]} role="status">
  {#if open}
    <div class="kd-toast__box">
      <p class="kd-toast__text">{message}</p>
      {@render actions?.()}
      <button
        class="kd-toast__close"
        type="button"
        aria-label={closeLabel}
        title={closeLabel}
        onclick={close}
      ></button>
    </div>
  {/if}
</div>
