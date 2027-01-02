<script setup lang="ts">
import "@despokd/kd-design-system/css/action-menu.css";
import {
  actionMenuClass,
  dismissDisclosure,
  type ActionMenuProps,
} from "@despokd/kd-design-system/shared";
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

defineProps<ActionMenuProps>();

defineSlots<{
  /** Full-width Buttons, each with an icon in `leading`. One that deletes comes last. */
  default?(): unknown;
}>();

const details = useTemplateRef("details");
let stop: (() => void) | undefined;
onMounted(
  () => (stop = dismissDisclosure(details.value!, { closeOnAction: true })),
);
onBeforeUnmount(() => stop?.());
</script>

<template>
  <details ref="details" :class="actionMenuClass">
    <summary
      class="kd-action-menu__toggle"
      :aria-label="label"
      :title="label"
    ></summary>
    <div class="kd-action-menu__list"><slot /></div>
  </details>
</template>
