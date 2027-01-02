<script setup lang="ts">
import "@despokd/kd-design-system/css/link.css";
import {
  linkClass,
  newTabLabel as defaultLabel,
  type LinkProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<LinkProps>(), {
  newTabLabel: defaultLabel,
  standalone: false,
  plain: false,
  current: false,
});
</script>

<template>
  <a
    :href="href"
    :target="target"
    :aria-current="current ? 'page' : undefined"
    :class="linkClass($props)"
    ><slot /><span v-if="target === '_blank'" class="kd-link__hint">{{
      ` ${newTabLabel}`
    }}</span></a
  >
</template>
