<script setup lang="ts">
import "@despokd/kd-design-system/css/toast.css";
import {
  runToast,
  toastCloseLabel,
  toastDuration,
  type ToastProps,
} from "@despokd/kd-design-system/shared";
import { onMounted, onWatcherCleanup, useTemplateRef, watch } from "vue";

const props = withDefaults(defineProps<ToastProps>(), {
  duration: toastDuration,
  closeLabel: toastCloseLabel,
});

/** Shows the message. The component has to be on the page before, so that screen readers notice it. */
const open = defineModel<boolean>("open", { default: false });

defineSlots<{
  /** One Button at most, for something that is also possible elsewhere. */
  actions?(): unknown;
}>();

const root = useTemplateRef("root");
const close = () => (open.value = false);

onMounted(() =>
  watch(
    [open, () => props.message, () => props.duration],
    ([isOpen, , duration]) => {
      if (isOpen) onWatcherCleanup(runToast(root.value!, duration, close));
    },
    { immediate: true },
  ),
);
</script>

<template>
  <div ref="root" class="kd-toast" role="status">
    <div v-if="open" class="kd-toast__box">
      <p class="kd-toast__text">{{ message }}</p>
      <slot name="actions" />
      <button
        class="kd-toast__close"
        type="button"
        :aria-label="closeLabel"
        :title="closeLabel"
        @click="close"
      ></button>
    </div>
  </div>
</template>
