<script setup lang="ts">
import html from "../../../stories/article.html?raw";
import type { ModalProps } from "@despokd/kd-design-system/shared";
import { ref } from "vue";
import { Article, Button, Modal } from "../src/index.js";

const props = defineProps<ModalProps & { open?: boolean }>();

const isOpen = ref(props.open);
</script>

<template>
  <Button @click="isOpen = true">Open dialog</Button>
  <Modal v-model:open="isOpen" :heading="heading" :size="size">
    <!-- eslint-disable-next-line vue/no-v-html -- our own file -->
    <Article v-if="size === 'large'"><div v-html="html" /></Article>
    <template v-else>The entry cannot be restored.</template>
    <template v-if="size !== 'large'" #actions>
      <Button variant="secondary" @click="isOpen = false">Keep entry</Button>
      <Button variant="danger" @click="isOpen = false">Delete entry</Button>
    </template>
  </Modal>
</template>
