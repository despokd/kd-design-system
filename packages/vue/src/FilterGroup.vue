<script setup lang="ts">
import "@despokd/kd-design-system/css/filter-group.css";
import type { FilterGroupProps } from "@despokd/kd-design-system/shared";
import { useId } from "vue";

defineProps<FilterGroupProps>();

/** The selected option. */
const value = defineModel<string>("value");

const name = useId();
</script>

<template>
  <fieldset class="kd-filter-group">
    <legend class="kd-filter-group__legend">{{ label }}</legend>
    <div class="kd-filter-group__options">
      <label
        v-for="option in options"
        :key="option.value"
        class="kd-filter-group__option"
      >
        <input
          type="radio"
          :name="name"
          :value="option.value"
          :checked="option.value === value"
          @change="value = option.value"
        />
        <span class="kd-filter-group__label">{{ option.label }}</span>
        {{ " " }}
        <span
          v-if="!option.all"
          class="kd-filter-group__bar"
          :style="{ '--kd-count': option.count }"
        ></span>
        <span
          :class="[
            'kd-filter-group__count',
            option.all && 'kd-filter-group__count--all',
          ]"
          >{{ option.count
          }}<span v-if="unit" class="kd-filter-group__unit">{{
            ` ${unit}`
          }}</span></span
        >
      </label>
    </div>
  </fieldset>
</template>
