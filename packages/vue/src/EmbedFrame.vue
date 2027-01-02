<script setup lang="ts">
import "@despokd/kd-design-system/css/embed-frame.css";
import {
  embedFrameLoaded,
  embedFrameLoading,
  type EmbedFrameProps,
} from "@despokd/kd-design-system/shared";
import { ref, watch } from "vue";
import Loading from "./Loading.vue";

const props = withDefaults(defineProps<EmbedFrameProps>(), {
  loadingLabel: embedFrameLoading,
  loadedLabel: embedFrameLoaded,
});

defineSlots<{
  /** What the frame shows, at the start of the bar. */
  title?(): unknown;
  /** Buttons at the end of the bar. */
  actions?(): unknown;
  /** A note below the loading display, such as whose privacy policy applies. */
  default?(): unknown;
}>();

const loaded = ref(false);
watch(
  () => props.src,
  () => (loaded.value = false),
);
</script>

<template>
  <div class="kd-embed-frame">
    <div class="kd-embed-frame__bar">
      <div class="kd-embed-frame__title"><slot name="title" /></div>
      <div class="kd-embed-frame__actions"><slot name="actions" /></div>
    </div>
    <div class="kd-embed-frame__view">
      <iframe
        class="kd-embed-frame__frame"
        :title="label"
        :src="src"
        @load="loaded = true"
      />
      <div class="kd-embed-frame__cover" :hidden="loaded">
        <Loading :label="loadingLabel" />
        <div class="kd-embed-frame__note"><slot /></div>
      </div>
    </div>
    <p class="kd-embed-frame__status" role="status">
      {{ loaded ? loadedLabel : "" }}
    </p>
  </div>
</template>
