import { svelte } from "@sveltejs/vite-plugin-svelte";
import vue from "@vitejs/plugin-vue";

/** @type {import("vite").UserConfig} */
export default {
  base: "./",
  plugins: [svelte(), vue()],
  build: { assetsInlineLimit: 0, modulePreload: { polyfill: false } },
};
