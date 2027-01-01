<script setup lang="ts">
import "@despokd/kd-design-system/css/switch.css";
import {
  switchClass,
  type SwitchProps,
} from "@despokd/kd-design-system/shared";
import { useId } from "vue";

withDefaults(defineProps<SwitchProps>(), { variant: "inline" });

/** The selected option. */
const value = defineModel<string>("value");

const name = useId();
</script>

<template>
  <label v-if="variant === 'dropdown'" :class="switchClass($props)">
    <span class="kd-switch__label">{{ label }}</span>
    <span class="kd-switch__field">
      <select
        class="kd-switch__select"
        @change="value = ($event.target as HTMLSelectElement).value"
      >
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :lang="option.lang"
          :selected="option.value === value"
        >
          {{ option.label }}
        </option>
      </select>
    </span>
  </label>
  <fieldset v-else :class="switchClass($props)">
    <legend class="kd-switch__label">{{ label }}</legend>
    <div class="kd-switch__options">
      <label
        v-for="option in options"
        :key="option.value"
        class="kd-switch__option"
        :lang="option.lang"
      >
        <input
          type="radio"
          :name="name"
          :value="option.value"
          :checked="option.value === value"
          @change="value = option.value"
        />
        <span>{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>
