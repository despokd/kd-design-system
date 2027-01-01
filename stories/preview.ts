import "@despokd/kd-design-system/base.css";
import "@despokd/kd-design-system/fonts.css";
import "./preview.css";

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
  globalTypes: {
    theme: {
      description: "Dark or light",
      toolbar: {
        title: "Theme",
        icon: "contrast" as const,
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
        ],
        dynamicTitle: true,
      },
    },
  },
  // The accessibility tests run every story once per theme
  initialGlobals: { theme: import.meta.env.STORYBOOK_THEME ?? "dark" },
  loaders: [
    ({ globals }: { globals: Record<string, unknown> }) => {
      document.documentElement.dataset.theme = String(globals.theme);
      document.body.classList.add("kd");
      return {};
    },
  ],
};
