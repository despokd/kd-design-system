// svelte-check cannot read .vue files; vue-tsc resolves the real file instead
declare module "*.vue" {
  import type { Component } from "vue";
  const component: Component;
  export default component;
}
