<script setup lang="ts">
import "@despokd/kd-design-system/css/link-hub.css";
import {
  linkHubLine,
  linkHubPrompt,
  linkHubStyle,
  linkHubViewBox,
  type LinkHubProps,
} from "@despokd/kd-design-system/shared";

withDefaults(defineProps<LinkHubProps>(), { prompt: linkHubPrompt });

defineSlots<{
  /** What all links belong to, such as an Avatar with the size `fill`. */
  media?(): unknown;
}>();
</script>

<template>
  <div class="kd-link-hub" :style="linkHubStyle(links, prompt)">
    <div class="kd-link-hub__body">
      <div class="kd-link-hub__media"><slot name="media" /></div>
      <ul class="kd-link-hub__list">
        <li
          v-for="({ label, href, description, rel }, index) in links"
          :key="href"
          class="kd-link-hub__item"
        >
          <a class="kd-link-hub__link" :href="href" :rel="rel">
            <span class="kd-link-hub__text">
              <span class="kd-link-hub__label">{{ label }}</span>
              {{ " " }}
              <span
                v-if="description !== undefined"
                class="kd-link-hub__description"
                >{{ description }}</span
              >
            </span>
          </a>
          <svg
            class="kd-link-hub__line"
            :viewBox="linkHubViewBox(links.length)"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path :d="linkHubLine(index, links.length)" />
          </svg>
          <span class="kd-link-hub__name" aria-hidden="true">{{ label }}</span>
        </li>
      </ul>
      <div class="kd-link-hub__board" aria-hidden="true">{{ prompt }}</div>
    </div>
  </div>
</template>
