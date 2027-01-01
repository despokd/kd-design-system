<script setup lang="ts">
import "@despokd/kd-design-system/css/floating-bar.css";
import { floatingBarClass } from "@despokd/kd-design-system/shared";

defineSlots<{
  /** Navigation and controls, such as standalone Links and a ThemeSwitch. */
  default?(): unknown;
}>();
</script>

<template>
  <div :class="floatingBarClass"><slot /></div>
</template>
