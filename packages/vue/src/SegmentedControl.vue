<script setup lang="ts">
import "@despokd/kd-design-system/css/segmented-control.css";
import {
  segmentedControlClass,
  type SegmentedControlProps,
} from "@despokd/kd-design-system/shared";
import { useId } from "vue";

defineProps<SegmentedControlProps>();

/** The selected option. */
const value = defineModel<string>("value");

const name = useId();
</script>

<template>
  <fieldset :class="segmentedControlClass($props)">
    <legend class="kd-segmented-control__label">{{ label }}</legend>
    <div class="kd-segmented-control__options">
      <label
        v-for="option in options"
        :key="option.value"
        class="kd-segmented-control__option"
        :title="option.description"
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
        <span
          v-if="option.description !== undefined"
          class="kd-segmented-control__description"
          >{{ option.description }}</span
        >
      </label>
    </div>
  </fieldset>
</template>
