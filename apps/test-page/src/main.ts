import "@despokd/kd-design-system/base.css";
import "@despokd/kd-design-system/fonts.css";
import "./page.css";
import { mount } from "svelte";
import { createApp } from "vue";
import SvelteDemo from "./Demo.svelte";
import VueDemo from "./Demo.vue";
import ThemeSwitch from "./ThemeSwitch.svelte";

const target = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`#${id} is missing`);
  return element;
};

mount(ThemeSwitch, { target: target("theme") });
mount(SvelteDemo, { target: target("svelte") });
createApp(VueDemo).mount(target("vue"));
