<script setup lang="ts">
import html from "../../../stories/article.html?raw";
import person from "../../../stories/person.svg";
import { links } from "../../../stories/link-hub.js";
import { footerLinks } from "../../../stories/recipes/link-page.js";
import { languages } from "../../../stories/switch.js";
import "../../../stories/recipes/link-page.css";
import {
  AppHeader,
  Article,
  Avatar,
  Footer,
  LinkHub,
  Readout,
  Switch,
  ThemeSwitch,
  Title,
} from "../src/index.js";

defineProps<{ text?: boolean }>();
</script>

<template>
  <div class="link-page">
    <AppHeader home-href="#" minimal>
      Example
      <template #actions>
        <Switch
          label="Language"
          :options="languages"
          value="en"
          variant="dropdown"
          minimal
        />
        <ThemeSwitch variant="dropdown" minimal />
      </template>
    </AppHeader>
    <main v-if="text" id="main" tabindex="-1" class="link-page__text">
      <Title :level="1">Imprint</Title>
      <!-- eslint-disable-next-line vue/no-v-html -- our own file -->
      <Article><div v-html="html" /></Article>
    </main>
    <main v-else id="main" tabindex="-1" class="link-page__start">
      <div class="link-page__intro">
        <Title :level="1">Alex Example</Title>
        <Readout label="Motto" class="link-page__readout">
          <template #leading>★</template>
          Builds small things for the web.
        </Readout>
      </div>
      <LinkHub :links="links">
        <template #media><Avatar :src="person" alt="" size="fill" /></template>
      </LinkHub>
    </main>
    <Footer :links="footerLinks" minimal />
  </div>
</template>
