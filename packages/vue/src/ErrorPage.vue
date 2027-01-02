<script setup lang="ts">
import "@despokd/kd-design-system/css/error-page.css";
import {
  errorPageCode,
  type ErrorPageProps,
} from "@despokd/kd-design-system/shared";
import Title from "./Title.vue";

withDefaults(defineProps<ErrorPageProps>(), { code: errorPageCode, level: 1 });

defineSlots<{
  /** What the visitor can do now, in one or two sentences. */
  default?(): unknown;
  /** Links as Buttons, first the one to the start page. */
  actions?(): unknown;
}>();
</script>

<template>
  <div class="kd-error-page">
    <p class="kd-error-page__display">
      <span class="kd-error-page__code">{{ code }}</span>
    </p>
    <Title :level="level" size="section">{{ heading }}</Title>
    <div v-if="$slots.default" class="kd-error-page__text"><slot /></div>
    <div v-if="$slots.actions" class="kd-error-page__actions">
      <slot name="actions" />
    </div>
  </div>
</template>
