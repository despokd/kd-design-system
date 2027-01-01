// Installs the packed packages into small sites, the way a website would,
// then builds and prerenders them.
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const work = mkdtempSync(join(tmpdir(), "kd-packages-"));
const { devDependencies: versions } = JSON.parse(
  readFileSync(join(root, "package.json"), "utf8"),
);
const npm = (args, cwd) =>
  execFileSync("npm", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });

const pack = (name) =>
  join(
    work,
    JSON.parse(
      npm(
        ["pack", "--json", "--pack-destination", work],
        join(root, "packages", name),
      ),
    )[0].filename,
  );

const sites = {
  core: {
    config: `export default { ssr: { noExternal: [/^@despokd\\//] } };`,
    body: "<kd-button>Send</kd-button>",
    main: `import "@despokd/kd-design-system/button";`,
    // The HTML is the page itself; the import must not need a browser
    server: `import "@despokd/kd-design-system"; export const html = "";`,
  },
  svelte: {
    plugin: "@sveltejs/vite-plugin-svelte",
    config: `import { svelte } from "@sveltejs/vite-plugin-svelte"; export default { plugins: [svelte()] };`,
    app: [
      "App.svelte",
      `<script>import { Button } from "@despokd/kd-design-system-svelte";</script><Button>Send</Button>`,
    ],
    main: `import { mount } from "svelte"; import App from "./App.svelte"; mount(App, { target: document.body });`,
    server: `import { render } from "svelte/server"; import { ThemeSwitch } from "@despokd/kd-design-system-svelte"; import App from "./App.svelte"; export const html = render(App).body + render(ThemeSwitch).body;`,
  },
  vue: {
    plugin: "@vitejs/plugin-vue",
    config: `import vue from "@vitejs/plugin-vue"; export default { plugins: [vue()], ssr: { noExternal: [/^@despokd\\//] } };`,
    app: [
      "App.vue",
      `<script setup>import { Button } from "@despokd/kd-design-system-vue";</script><template><Button>Send</Button></template>`,
    ],
    main: `import { createApp } from "vue"; import App from "./App.vue"; createApp(App).mount(document.body);`,
    server: `import { createSSRApp } from "vue"; import { renderToString } from "vue/server-renderer"; import { ThemeSwitch } from "@despokd/kd-design-system-vue"; import App from "./App.vue"; export const html = await renderToString(createSSRApp(App)) + await renderToString(createSSRApp(ThemeSwitch));`,
  },
};

const expect = (condition, message) => {
  if (!condition) throw new Error(message);
  console.log(`ok  ${message}`);
};

try {
  const core = pack("core");
  for (const [name, site] of Object.entries(sites)) {
    const dir = join(work, name);
    mkdirSync(dir);
    const write = (file, text) => writeFileSync(join(dir, file), text);
    write(
      "package.json",
      JSON.stringify({
        private: true,
        type: "module",
        dependencies: {
          "@despokd/kd-design-system": `file:${core}`,
          ...(name !== "core" && {
            [`@despokd/kd-design-system-${name}`]: `file:${pack(name)}`,
            [name]: versions[name],
            [site.plugin]: versions[site.plugin],
          }),
          vite: versions.vite,
        },
        overrides: { "@despokd/kd-design-system": `file:${core}` },
      }),
    );
    write("vite.config.js", site.config);
    write(
      "index.html",
      `<body>${site.body ?? ""}<script type="module" src="./main.js"></script></body>`,
    );
    write(
      "main.js",
      `import "@despokd/kd-design-system/base.css"; ${site.main}`,
    );
    write("server.js", site.server);
    if (site.app) write(...site.app);
    npm(["install", "--no-audit", "--no-fund"], dir);
    const vite = (...args) =>
      npm(["exec", "--", "vite", "build", "--logLevel", "warn", ...args], dir);
    vite();
    vite("--ssr", "server.js", "--outDir", "server");

    const assets = join(dir, "dist/assets");
    const css = readdirSync(assets)
      .filter((file) => file.endsWith(".css"))
      .map((file) => readFileSync(join(assets, file), "utf8"))
      .join("");
    expect(
      css.includes(".kd-button"),
      `${name}: the site's CSS holds the button`,
    );
    expect(
      !css.includes(".kd-theme-switch"),
      `${name}: and no CSS of components it does not use`,
    );
    const html = execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import { html } from "./server/server.js"; console.log(html)`,
      ],
      { cwd: dir, encoding: "utf8" },
    );
    if (name === "core") {
      console.log("ok  core: imports without a browser");
      continue;
    }
    expect(
      /<button[^>]*class="kd-button kd-button--primary"/.test(html),
      `${name}: prerenders without a browser`,
    );
    expect(
      /<input[^>]*value="system"[^>]*checked/.test(html),
      `${name}: prerenders the theme switch with System selected`,
    );
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
