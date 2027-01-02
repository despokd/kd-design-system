<script setup lang="ts">
import { bin, pencil } from "../../../stories/icons.js";
import type { contacts } from "../../../stories/recipes/contact-row.js";
import { Avatar, IconButton, Link, Row } from "../src/index.js";
import Icon from "./Icon.vue";

defineProps<{ contact: (typeof contacts)[number] }>();
</script>

<template>
  <Row :level="2">
    <template #media>
      <Avatar :initials="contact.initials" alt="" size="small" />
    </template>
    <template #title>{{ contact.name }}</template>
    <template #meta>{{ contact.company }}</template>
    <Link :href="`tel:${contact.phone.replaceAll(' ', '')}`">{{
      contact.phone
    }}</Link>
    <Link :href="`mailto:${contact.email}`">{{ contact.email }}</Link>
    <template #actions>
      <IconButton variant="quiet" :label="`Edit ${contact.name}`"
        ><Icon :svg="pencil"
      /></IconButton>
      <IconButton variant="quiet" :label="`Delete ${contact.name}`"
        ><Icon :svg="bin"
      /></IconButton>
    </template>
  </Row>
</template>
