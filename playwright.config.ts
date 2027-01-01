import { defineConfig, devices } from "@playwright/test";

const sites = [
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
    use: { baseURL: `http://localhost:${port}` },
  })),
  webServer: sites.map(({ port, dir }) => ({
    command: `node node_modules/sirv-cli/bin.js ${dir} --port ${port}`,
    port,
    reuseExistingServer: false,
  })),
});
