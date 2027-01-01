<script setup lang="ts">
import "@despokd/kd-design-system/css/avatar.css";
import {
  avatarClass,
  type AvatarProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<AvatarProps>(), { size: "medium" });
</script>

<template>
  <span v-if="src" :class="avatarClass($props)"
    ><img class="kd-avatar__image" :src="src" :alt="alt"
  /></span>
  <span
    v-else-if="alt"
    :class="avatarClass($props)"
    role="img"
    :aria-label="alt"
    >{{ initials }}</span
  >
  <span v-else :class="avatarClass($props)" aria-hidden="true">{{
    initials
  }}</span>
</template>
