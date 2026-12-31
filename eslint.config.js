import js from "@eslint/js";
import prettier from "eslint-config-prettier/flat";
import svelte from "eslint-plugin-svelte";
import vue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig(
  globalIgnores([
    "**/dist/",
    "**/storybook-static/",
    "**/.svelte-kit/",
    "preview/",
    "playwright-report/",
    "test-results/",
  ]),
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  vue.configs["flat/recommended"],
  prettier,
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  {
    files: ["**/*.svelte", "**/*.vue"],
    languageOptions: { parserOptions: { parser: ts.parser } },
    rules: {
      // TypeScript checks undefined names
      "no-undef": "off",
      // Components are named after what they are: Button, Tile
      "vue/multi-word-component-names": "off",
      "vue/no-reserved-component-names": "off",
      // Undefined is the documented default of optional props
      "vue/require-default-prop": "off",
    },
  },
);
