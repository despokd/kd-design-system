<script setup lang="ts">
import "@despokd/kd-design-system/css/tag.css";
import { tagClass, type TagProps } from "@despokd/kd-design-system/shared";

defineProps<TagProps>();

defineSlots<{
  /** One to three words. */
  default?(): unknown;
}>();
</script>

<template>
  <span :class="tagClass($props)"><slot /></span>
</template>
