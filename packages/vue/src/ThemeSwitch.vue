<script setup lang="ts">
import "@despokd/kd-design-system/css/theme-switch.css";
import {
  onThemeChange,
  setTheme,
  themeLabels,
  themes,
  type Theme,
  type ThemeSwitchProps,
} from "@despokd/kd-design-system/shared";
import { onBeforeUnmount, onMounted, ref, useId } from "vue";

withDefaults(defineProps<ThemeSwitchProps>(), {
  label: "Theme",
  labels: () => themeLabels,
});

const name = useId();
const theme = ref<Theme>("system");

let stop: () => void;
onMounted(() => (stop = onThemeChange((next) => (theme.value = next))));
onBeforeUnmount(() => stop());
</script>

<template>
  <fieldset class="kd-theme-switch">
    <legend class="kd-theme-switch__label">{{ label }}</legend>
    <div class="kd-theme-switch__options">
      <label
        v-for="option in themes"
        :key="option"
        class="kd-theme-switch__option"
      >
        <input
          type="radio"
          :name="name"
          :value="option"
          :checked="theme === option"
          @change="setTheme(option)"
        />
        {{ labels[option] }}
      </label>
    </div>
  </fieldset>
</template>
