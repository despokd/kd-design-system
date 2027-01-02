<script setup lang="ts">
import {
  onThemeChange,
  setTheme,
  themeLabels,
  themeOptions,
  type Theme,
  type ThemeSwitchProps,
} from "@despokd/kd-design-system/shared";
import { onBeforeUnmount, onMounted, ref } from "vue";
import Switch from "./Switch.vue";

withDefaults(defineProps<ThemeSwitchProps>(), {
  label: "Theme",
  labels: () => themeLabels,
  variant: "inline",
});

const theme = ref<Theme>("system");

let stop: () => void;
onMounted(() => (stop = onThemeChange((next) => (theme.value = next))));
onBeforeUnmount(() => stop());
</script>

<template>
  <Switch
    :label="label"
    :options="themeOptions(labels)"
    :variant="variant"
    :minimal="minimal"
    :hide-label="hideLabel"
    :value="theme"
    @update:value="setTheme($event as Theme)"
  />
</template>
