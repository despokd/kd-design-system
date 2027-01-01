<script setup lang="ts">
import "@despokd/kd-design-system/css/lead.css";

defineSlots<{
  /** The statement, one or two sentences. */
  default?(): unknown;
  /** Decoration in front of the text, such as an emoji. Hidden from screen readers. */
  leading?(): unknown;
}>();
</script>

<template>
  <p class="kd-lead">
    <span v-if="$slots.leading" class="kd-lead__leading" aria-hidden="true"
      ><slot name="leading"
    /></span>
    <span class="kd-lead__text"><slot /></span>
  </p>
</template>
