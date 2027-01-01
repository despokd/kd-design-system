<script setup lang="ts">
import "@despokd/kd-design-system/css/footer.css";
import {
  footerClass,
  type FooterProps,
} from "@despokd/kd-design-system/shared";
import Link from "./Link.vue";

withDefaults(defineProps<FooterProps>(), { links: () => [] });

defineSlots<{
  /** Short text in front of the links. */
  default?(): unknown;
}>();
</script>

<template>
  <footer :class="footerClass($props)">
    <slot />
    <ul v-if="links.length" class="kd-footer__links">
      <li v-for="{ label, ...link } in links" :key="link.href">
        <Link v-bind="link" :new-tab-label="newTabLabel" standalone>{{
          label
        }}</Link>
      </li>
    </ul>
  </footer>
</template>
