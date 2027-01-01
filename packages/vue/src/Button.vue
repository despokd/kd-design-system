<script setup lang="ts">
import "@despokd/kd-design-system/css/button.css";
import {
  buttonClass,
  type ButtonProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<ButtonProps>(), {
  variant: "primary",
  size: "medium",
  fullWidth: false,
  type: "button",
  disabled: false,
});

defineSlots<{
  /** Short text or icon in front of the label. Text becomes part of the accessible name. */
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
