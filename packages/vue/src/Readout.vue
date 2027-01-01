<script setup lang="ts">
import "@despokd/kd-design-system/css/readout.css";
import type { ReadoutProps } from "@despokd/kd-design-system/shared";

defineProps<ReadoutProps>();

defineSlots<{
  /** The statement, one or two sentences. */
  default?(): unknown;
  /** Decoration in front of the text, such as an emoji. Hidden from screen readers. */
  leading?(): unknown;
}>();
</script>

<template>
  <div class="kd-readout">
    <div class="kd-readout__screen">
      <p v-if="label !== undefined" class="kd-readout__label">{{ label }}</p>
      <p class="kd-readout__text">
        <span
          v-if="$slots.leading"
          class="kd-readout__leading"
          aria-hidden="true"
          ><slot name="leading"
        /></span>
        <span><slot /></span>
      </p>
    </div>
  </div>
</template>
