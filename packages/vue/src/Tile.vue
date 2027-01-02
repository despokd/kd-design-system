<script setup lang="ts">
import "@despokd/kd-design-system/css/tile.css";
import { tileClass, type TileProps } from "@despokd/kd-design-system/shared";

withDefaults(defineProps<TileProps>(), { level: 3 });

defineSlots<{
  /** An image at the top, which fills the width. Set `--kd-tile-media` for the colour behind it. */
  media?(): unknown;
  /** Inside the heading. */
  title(): unknown;
  /** A short text. */
  default?(): unknown;
  /** Facts, such as Tags. */
  meta?(): unknown;
  /** Buttons at the bottom. Their names say what they apply to: "Delete entry 3". */
  actions?(): unknown;
}>();
</script>

<template>
  <div :class="tileClass($props)">
    <div v-if="$slots.media" class="kd-tile__media"><slot name="media" /></div>
    <component :is="`h${level}`" class="kd-tile__title">
      <slot name="title" />
    </component>
    <div v-if="$slots.default" class="kd-tile__text"><slot /></div>
    <div v-if="$slots.meta" class="kd-tile__meta"><slot name="meta" /></div>
    <div v-if="$slots.actions" class="kd-tile__actions">
      <slot name="actions" />
    </div>
  </div>
</template>
