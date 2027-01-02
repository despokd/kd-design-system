<script lang="ts">
  import "@despokd/kd-design-system/css/modal.css";
  import {
    dismissModal,
    modalClass,
    modalCloseLabel,
    syncModal,
    type ModalProps,
  } from "@despokd/kd-design-system/shared";
  import { untrack, type Snippet } from "svelte";
  import type { HTMLDialogAttributes } from "svelte/elements";

  type Props = ModalProps &
    Omit<HTMLDialogAttributes, keyof ModalProps | "open"> & {
      /** Opens and closes the dialog. To ask before it closes, use `bind:open={() => open, decide}`. */
      open?: boolean;
      /** The content. Long content scrolls inside the dialog. */
      children?: Snippet;
      /** Buttons at the end, which stay visible. The main one comes last. */
      actions?: Snippet;
    };

  const id = $props.id();

  let {
    heading,
    open = $bindable(false),
    size = "medium",
    closeLabel = modalCloseLabel,
    class: className,
    children,
    actions,
    ...rest
  }: Props = $props();

  let dialog: HTMLDialogElement;
  const dismiss = () => {
    open = false;
  };

  $effect(() => {
    const element = dialog;
    const stop = dismissModal(element, () => untrack(() => open), dismiss);
    return () => {
      stop();
      // Gives the focus back before the dialog is gone
      syncModal(element, false);
    };
  });
  $effect(() => syncModal(dialog, open));
</script>

<dialog
  {...rest}
  bind:this={dialog}
  class={[modalClass({ size }), className]}
  aria-labelledby="{id}-heading"
>
  <div class="kd-modal__head">
    <h2 class="kd-modal__heading" id="{id}-heading">{heading}</h2>
    <button
      class="kd-modal__close"
      type="button"
      aria-label={closeLabel}
      title={closeLabel}
      onclick={dismiss}
    ></button>
  </div>
  <div class="kd-modal__body">{@render children?.()}</div>
  {#if actions}
    <div class="kd-modal__actions">{@render actions()}</div>
  {/if}
</dialog>
