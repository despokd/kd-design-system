<script setup lang="ts">
import "@despokd/kd-design-system/css/modal.css";
import {
  dismissModal,
  modalClass,
  modalCloseLabel,
  syncModal,
  type ModalProps,
} from "@despokd/kd-design-system/shared";
import { onBeforeUnmount, onMounted, useId, useTemplateRef, watch } from "vue";

withDefaults(defineProps<ModalProps>(), {
  size: "medium",
  closeLabel: modalCloseLabel,
});

/** Opens and closes the dialog. To ask before it closes, pass `:open` and decide in `@update:open`. */
const open = defineModel<boolean>("open", { default: false });

defineSlots<{
  /** The content. Long content scrolls inside the dialog. */
  default?(): unknown;
  /** Buttons at the end, which stay visible. The main one comes last. */
  actions?(): unknown;
}>();

const id = useId();
const dialog = useTemplateRef("dialog");
const dismiss = () => (open.value = false);

let stop: (() => void) | undefined;
onMounted(() => {
  stop = dismissModal(dialog.value!, () => open.value, dismiss);
  syncModal(dialog.value!, open.value);
});
watch(open, (next) => syncModal(dialog.value!, next), { flush: "post" });
onBeforeUnmount(() => {
  stop?.();
  // Gives the focus back before the dialog is gone
  syncModal(dialog.value!, false);
});
</script>

<template>
  <dialog
    ref="dialog"
    :class="modalClass($props)"
    :aria-labelledby="`${id}-heading`"
  >
    <div class="kd-modal__head">
      <h2 :id="`${id}-heading`" class="kd-modal__heading">{{ heading }}</h2>
      <button
        class="kd-modal__close"
        type="button"
        :aria-label="closeLabel"
        :title="closeLabel"
        @click="dismiss"
      ></button>
    </div>
    <div class="kd-modal__body"><slot /></div>
    <div v-if="$slots.actions" class="kd-modal__actions">
      <slot name="actions" />
    </div>
  </dialog>
</template>
