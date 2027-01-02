<script setup lang="ts">
import "@despokd/kd-design-system/css/panel.css";
import { panelClass, type PanelProps } from "@despokd/kd-design-system/shared";

withDefaults(defineProps<PanelProps>(), { variant: "accent" });

defineSlots<{
  /** What matters most in this place. Set `--kd-panel-space` to `0` for an image that reaches the edge. */
  default?(): unknown;
}>();
</script>

<template>
  <div :class="panelClass($props)">
    <div class="kd-panel__body"><slot /></div>
  </div>
</template>
