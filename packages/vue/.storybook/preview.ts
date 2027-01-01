import { setup, type Preview } from "@storybook/vue3-vite";
import { preview } from "../../../stories/preview.js";

// A docs page holds one Vue app per story, and useId() starts again in each
let apps = 0;
setup((app) => {
  app.config.idPrefix = `story-${++apps}`;
});

export default preview satisfies Preview;
