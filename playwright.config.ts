import { defineConfig, devices } from "@playwright/test";

const sites = [
  { name: "svelte", port: 6106, dir: "packages/svelte/storybook-static" },
  { name: "vue", port: 6107, dir: "packages/vue/storybook-static" },
  { name: "test-page", port: 6108, dir: "apps/test-page/dist" },
];

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  fullyParallel: true,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  // No project name in the path: Svelte and Vue share one reference image
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  // The reference images come from the same container that CI uses
  ignoreSnapshots: !process.env.CI && !process.env.SCREENSHOTS,
  use: {
    ...devices["Desktop Chrome"],
    trace: "on-first-retry",
    // Hinting changes glyph widths per system; without it images are comparable
    launchOptions: { args: ["--font-render-hinting=none"] },
  },
  projects: sites.map(({ name, port }) => ({
    name,
    testMatch: name === "test-page" ? "test-page.spec.ts" : "button*.spec.ts",
    use: { baseURL: `http://localhost:${port}` },
  })),
  webServer: sites.map(({ port, dir }) => ({
    command: `node node_modules/sirv-cli/bin.js ${dir} --port ${port}`,
    port,
    reuseExistingServer: false,
  })),
});
