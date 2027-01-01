<script setup lang="ts">
import "@despokd/kd-design-system/css/title.css";
import { titleClass, type TitleProps } from "@despokd/kd-design-system/shared";

withDefaults(defineProps<TitleProps>(), { level: 2, size: "medium" });
</script>

<template>
  <component :is="`h${level}`" :class="titleClass($props)"><slot /></component>
</template>
