<script setup lang="ts">
import html from "../../../stories/article.html?raw";
import person from "../../../stories/person.svg";
import { footerLinks, links } from "../../../stories/recipes/link-page.js";
import "../../../stories/recipes/link-page.css";
import {
  AppHeader,
  Article,
  Avatar,
  Button,
  Footer,
  ThemeSwitch,
  Title,
} from "../src/index.js";

defineProps<{ text?: boolean }>();
</script>

<template>
  <div class="link-page">
    <AppHeader home-href="#" minimal>
      Example
      <template #actions><ThemeSwitch minimal /></template>
    </AppHeader>
    <main v-if="text" id="main" tabindex="-1" class="link-page__text">
      <Title :level="1">Imprint</Title>
      <!-- eslint-disable-next-line vue/no-v-html -- our own file -->
      <Article><div v-html="html" /></Article>
    </main>
    <main v-else id="main" tabindex="-1" class="link-page__profile">
      <Avatar :src="person" alt="" size="large" />
      <Title :level="1">Alex Example</Title>
      <p>Builds small things for the web.</p>
      <ul class="link-page__links">
        <li v-for="{ name, url, number } in links" :key="url">
          <Button :href="url" variant="secondary" size="large" full-width>
            <template #leading>{{ number }}</template>
            {{ name }}
          </Button>
        </li>
      </ul>
    </main>
    <Footer :links="footerLinks" minimal />
  </div>
</template>
