import { join } from "node:path";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const packages = ["core", "svelte", "vue"];
const themes = ["dark", "light"];

// Every story of all Storybooks, in both themes, checked by addon-a11y
export default defineConfig({
  test: {
    projects: packages.flatMap((name) =>
      themes.map((theme) => {
        const root = join(import.meta.dirname, "packages", name);
        return {
          root,
          extends: join(root, "vite.config.js"),
          define: { "import.meta.env.STORYBOOK_THEME": JSON.stringify(theme) },
          plugins: [storybookTest({ configDir: join(root, ".storybook") })],
          test: {
            name: `${name} ${theme}`,
            browser: {
              enabled: true,
              headless: true,
              provider: playwright(),
              instances: [{ browser: "chromium" as const }],
            },
          },
        };
      }),
    ),
  },
});
