<script setup lang="ts">
import { createStaticVNode } from "vue";

const props = defineProps<{ svg: string }>();
const icon = createStaticVNode(props.svg, 1);
</script>

<template><component :is="icon" /></template>
