// Bundles all web components into kd.js, for pages without a build step.
import { build } from "vite";

await build({
  configFile: false,
  logLevel: "warn",
  // kd.css holds the styles
  plugins: [
    {
      name: "without-css",
      enforce: "pre",
      resolveId: (id) => (id.endsWith(".css") ? "\0css" : undefined),
      load: (id) => (id === "\0css" ? "" : undefined),
    },
  ],
  build: {
    emptyOutDir: false,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: () => "kd.js" },
  },
});
