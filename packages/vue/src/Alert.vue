<script setup lang="ts">
import "@despokd/kd-design-system/css/alert.css";
import {
  alertClass,
  alertRole,
  type AlertProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<AlertProps>(), { variant: "notice" });

defineSlots<{
  /** The message: first what is the case, then what to do. */
  default?(): unknown;
}>();
</script>

<template>
  <div :class="alertClass($props)" :role="alertRole($props)">
    <div class="kd-alert__text"><slot /></div>
  </div>
</template>
