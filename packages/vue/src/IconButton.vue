<script setup lang="ts">
import "@despokd/kd-design-system/css/icon-button.css";
import {
  iconButtonClass,
  type IconButtonProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<IconButtonProps>(), {
  variant: "secondary",
  type: "button",
  disabled: false,
});

defineSlots<{
  /** The icon, an `svg` of 20px with `aria-hidden="true"`. */
  default?(): unknown;
}>();
</script>

<template>
  <a
    v-if="href !== undefined"
    :href="href"
    :class="iconButtonClass($props)"
    :aria-label="label"
    :title="label"
    ><slot
  /></a>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    :class="iconButtonClass($props)"
    :aria-label="label"
    :title="label"
  >
    <slot />
  </button>
</template>
