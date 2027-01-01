import { join } from "node:path";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

const frameworks = ["svelte", "vue"];
// Started from within Storybook (addon-mcp, test panel), each Storybook may
// appear only once
const themes = process.env.VITEST_STORYBOOK ? ["dark"] : ["dark", "light"];

// Every story of both Storybooks, in both themes, checked by addon-a11y
export default defineConfig({
  test: {
    projects: frameworks.flatMap((framework) =>
      themes.map((theme) => {
        const root = join(import.meta.dirname, "packages", framework);
        return {
          root,
          extends: join(root, "vite.config.js"),
          define: { "import.meta.env.STORYBOOK_THEME": JSON.stringify(theme) },
          plugins: [storybookTest({ configDir: join(root, ".storybook") })],
          test: {
            name: `${framework} ${theme}`,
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
