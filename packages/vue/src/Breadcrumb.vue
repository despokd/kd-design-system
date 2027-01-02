<script setup lang="ts">
import "@despokd/kd-design-system/css/breadcrumb.css";
import {
  breadcrumbLabel,
  type BreadcrumbProps,
} from "@despokd/kd-design-system/shared";
import Link from "./Link.vue";

withDefaults(defineProps<BreadcrumbProps>(), { label: breadcrumbLabel });
</script>

<template>
  <nav class="kd-breadcrumb" :aria-label="label">
    <ol class="kd-breadcrumb__items">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="kd-breadcrumb__item"
      >
        <span v-if="item.href === undefined" aria-current="page">{{
          item.label
        }}</span>
        <Link v-else :href="item.href" standalone>{{ item.label }}</Link>
      </li>
    </ol>
  </nav>
</template>
