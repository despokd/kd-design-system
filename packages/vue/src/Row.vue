<script setup lang="ts">
import "@despokd/kd-design-system/css/row.css";
import {
  rowClass,
  rowTitleTag,
  type RowProps,
} from "@despokd/kd-design-system/shared";

defineProps<RowProps>();

defineSlots<{
  /** What the row is about. */
  title?(): unknown;
  /** In front of the title, such as a small Avatar. */
  media?(): unknown;
  /** A short line below the title. */
  meta?(): unknown;
  /** More details, side by side. They move below the title when the row is narrow. */
  default?(): unknown;
  /** Buttons at the end. Their labels name the row, such as "Delete entry 3". */
  actions?(): unknown;
}>();
</script>

<template>
  <div :class="rowClass">
    <div v-if="$slots.media" class="kd-row__media"><slot name="media" /></div>
    <div class="kd-row__text">
      <component :is="rowTitleTag($props)" class="kd-row__title"
        ><slot name="title"
      /></component>
      <div v-if="$slots.meta" class="kd-row__meta"><slot name="meta" /></div>
    </div>
    <div v-if="$slots.default" class="kd-row__details"><slot /></div>
    <div v-if="$slots.actions" class="kd-row__actions">
      <slot name="actions" />
    </div>
  </div>
</template>
