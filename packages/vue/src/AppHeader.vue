<script setup lang="ts">
import "@despokd/kd-design-system/css/app-header.css";
import {
  appHeaderClass,
  appHeaderDefaults,
  type AppHeaderProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<AppHeaderProps>(), {
  homeHref: appHeaderDefaults.homeHref,
  skipLabel: appHeaderDefaults.skipLabel,
  skipHref: appHeaderDefaults.skipHref,
});

defineSlots<{
  /** The site's name, inside the link to the start page. */
  default?(): unknown;
  /** Controls at the end, such as a ThemeSwitch. */
  actions?(): unknown;
}>();
</script>

<template>
  <header :class="appHeaderClass($props)">
    <a class="kd-app-header__skip" :href="skipHref">{{ skipLabel }}</a>
    <a class="kd-app-header__home" :href="homeHref"><slot /></a>
    <div v-if="$slots.actions" class="kd-app-header__actions">
      <slot name="actions" />
    </div>
  </header>
</template>
