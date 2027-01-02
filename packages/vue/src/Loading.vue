<script setup lang="ts">
import "@despokd/kd-design-system/css/loading.css";
import {
  loadingCells,
  loadingClass,
  loadingLabel,
  type LoadingProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<LoadingProps>(), {
  label: loadingLabel,
  size: "medium",
});
</script>

<template>
  <div :class="loadingClass($props)" role="status">
    <span class="kd-loading__cells" aria-hidden="true">
      <span
        v-for="cell in loadingCells"
        :key="cell"
        class="kd-loading__cell"
        :style="{ '--kd-cell': cell }"
      />
    </span>
    <span>{{ label }}</span>
  </div>
</template>
