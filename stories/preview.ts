import { withThemeByDataAttribute } from "@storybook/addon-themes";
import "@despokd/kd-design-system/reset.css";
import "@despokd/kd-design-system/base.css";
import "@despokd/kd-design-system/fonts.css";
import "@despokd/kd-design-system/print.css";
import "@despokd/kd-design-system/code.css";
import "./preview.css";

document.body.classList.add("kd");

/** Preview settings shared by both Storybooks. */
export const preview = {
  parameters: {
    a11y: {
      test: "error",
      config: {
        rules: [{ id: "label-content-name-mismatch", enabled: true }],
      },
    },
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ["Foundations", "Primitives", "Patterns", "Recipes"],
      },
    },
  },
  // The accessibility tests run every story once per theme
  initialGlobals: { theme: import.meta.env.STORYBOOK_THEME ?? "dark" },
  decorators: [
    withThemeByDataAttribute({
      themes: { dark: "dark", light: "light" },
      defaultTheme: "dark",
      attributeName: "data-theme",
    }),
  ],
};
