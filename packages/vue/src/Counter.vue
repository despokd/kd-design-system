<script setup lang="ts">
import "@despokd/kd-design-system/css/counter.css";
import {
  counterDigits,
  type CounterProps,
} from "@despokd/kd-design-system/shared";

defineProps<CounterProps>();
</script>

<template>
  <p class="kd-counter">
    <span class="kd-counter__digits" aria-hidden="true">
      <span
        v-for="(digit, index) in counterDigits(value)"
        :key="index"
        class="kd-counter__digit"
        :data-digit="digit"
      ></span>
    </span>
    <span class="kd-counter__value">{{ value }}</span>
    {{ " " }}
    <span class="kd-counter__label">{{ label }}</span>
  </p>
</template>
