<script setup lang="ts">
import "@despokd/kd-design-system/css/empty-state.css";
import type { EmptyStateProps } from "@despokd/kd-design-system/shared";

withDefaults(defineProps<EmptyStateProps>(), { level: 2 });

defineSlots<{
  /** Why it is empty, or how to fill it, in one sentence. */
  default?(): unknown;
  /** Buttons for the next step. */
  actions?(): unknown;
}>();
</script>

<template>
  <div class="kd-empty-state">
    <component :is="`h${level}`" class="kd-empty-state__heading">
      {{ heading }}
    </component>
    <div v-if="$slots.default" class="kd-empty-state__text"><slot /></div>
    <div v-if="$slots.actions" class="kd-empty-state__actions">
      <slot name="actions" />
    </div>
  </div>
</template>
