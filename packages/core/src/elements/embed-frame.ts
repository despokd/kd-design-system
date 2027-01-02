import "@despokd/kd-design-system/css/embed-frame.css";
import {
  embedFrameLoaded,
  embedFrameLoading,
  type EmbedFrameProps,
} from "../embed-frame.js";
import { define, h } from "./define.js";
import { renderLoading } from "./loading.js";

/**
 * @slot title What the frame shows, at the start of the bar.
 * @slot actions Buttons at the end of the bar.
 * @slot default A note below the loading display, such as whose privacy policy applies.
 */
export const EmbedFrameElement = define<EmbedFrameProps>(
  "kd-embed-frame",
  {
    src: "",
    label: "",
    loadingLabel: embedFrameLoading,
    loadedLabel: embedFrameLoaded,
  },
  ({ src, label, loadingLabel, loadedLabel }, slot) => {
    const frame = h("iframe", {
      class: "kd-embed-frame__frame",
      title: label,
      src,
    });
    const cover = h(
      "div",
      { class: "kd-embed-frame__cover" },
      renderLoading({ label: loadingLabel }),
      h("div", { class: "kd-embed-frame__note" }, ...slot()),
    );
    const status = h("p", {
      class: "kd-embed-frame__status",
      role: "status",
    });
    frame.addEventListener("load", () => {
      cover.hidden = true;
      status.textContent = loadedLabel!;
    });
    return h(
      "div",
      { class: "kd-embed-frame" },
      h(
        "div",
        { class: "kd-embed-frame__bar" },
        h("div", { class: "kd-embed-frame__title" }, ...slot("title")),
        h("div", { class: "kd-embed-frame__actions" }, ...slot("actions")),
      ),
      h("div", { class: "kd-embed-frame__view" }, frame, cover),
      status,
    );
  },
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-embed-frame": InstanceType<typeof EmbedFrameElement>;
  }
}
