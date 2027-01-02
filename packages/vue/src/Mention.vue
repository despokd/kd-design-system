<script setup lang="ts">
import "@despokd/kd-design-system/css/mention.css";
import {
  inspiration,
  type MentionProps,
} from "@despokd/kd-design-system/shared";
import Link from "./Link.vue";

withDefaults(defineProps<MentionProps>(), {
  text: inspiration.text,
  href: inspiration.href,
});
</script>

<template>
  <p class="kd-mention">
    {{ text }}
    <Link :href="href" target="_blank" :new-tab-label="newTabLabel"
      ><span lang="en">{{ inspiration.name }}</span></Link
    >
  </p>
</template>
