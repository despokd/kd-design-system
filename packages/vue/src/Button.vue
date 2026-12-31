<script setup lang="ts">
import "@despokd/kd-design-system/css/button.css";
import { buttonClass, type ButtonProps } from "@despokd/kd-design-system";

withDefaults(defineProps<ButtonProps>(), { type: "button" });

defineSlots<{
  /** Short text or icon in front of the label. */
  leading?(): unknown;
  default?(): unknown;
}>();
</script>

<template>
  <a v-if="href !== undefined" :href="href" :class="buttonClass($props)">
    <span v-if="$slots.leading" class="kd-button__leading"
      ><slot name="leading"
    /></span>
    <slot />
  </a>
  <button v-else :type="type" :disabled="disabled" :class="buttonClass($props)">
    <span v-if="$slots.leading" class="kd-button__leading"
      ><slot name="leading"
    /></span>
    <slot />
  </button>
</template>
