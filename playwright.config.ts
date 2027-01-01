import { defineConfig, devices } from "@playwright/test";

const sites = [
  { name: "core", port: 6105, dir: "packages/core/storybook-static" },
  { name: "svelte", port: 6106, dir: "packages/svelte/storybook-static" },
  { name: "vue", port: 6107, dir: "packages/vue/storybook-static" },
];

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    ...devices["Desktop Chrome"],
    trace: "on-first-retry",
  },
  projects: sites.map(({ name, port }) => ({
    name,
    testIgnore:
      name === "core" ? [] : ["web-components.spec.ts", "start-page.spec.ts"],
    use: { baseURL: `http://localhost:${port}` },
  })),
  webServer: sites.map(({ port, dir }) => ({
    command: `node node_modules/sirv-cli/bin.js ${dir} --port ${port}`,
    port,
    reuseExistingServer: false,
  })),
});
