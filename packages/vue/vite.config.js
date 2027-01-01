import vue from "@vitejs/plugin-vue";

/** @type {import("vite").UserConfig} */
export default {
  plugins: [vue()],
  build: {
    lib: { entry: "src/index.ts", formats: ["es"] },
    minify: false,
    rolldownOptions: {
      external: ["vue", /^@despokd\/kd-design-system/],
      output: {
        // One file per component keeps unused components and their CSS out
        preserveModules: true,
        preserveModulesRoot: "src",
        // Vue splits a component in two modules; keep Button.js the entry
        entryFileNames: ({ name, facadeModuleId }) =>
          name.replace(/\.vue$/, "") +
          (facadeModuleId?.includes("?vue") ? ".setup.js" : ".js"),
      },
    },
  },
};
