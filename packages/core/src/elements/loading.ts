import "@despokd/kd-design-system/css/loading.css";
import {
  loadingCells,
  loadingClass,
  loadingLabel,
  type LoadingProps,
} from "../loading.js";
import { define, h } from "./define.js";

/** Also draws the loading state of EmbedFrame. */
export const renderLoading = ({
  label = loadingLabel,
  size,
}: LoadingProps): HTMLElement =>
  h(
    "div",
    { class: loadingClass({ size }), role: "status" },
    h(
      "span",
      { class: "kd-loading__cells", "aria-hidden": "true" },
      ...loadingCells.map((cell) =>
        h("span", { class: "kd-loading__cell", style: `--kd-cell: ${cell}` }),
      ),
    ),
    h("span", {}, label),
  );

export const LoadingElement = define<LoadingProps>(
  "kd-loading",
  { label: loadingLabel, size: "medium" },
  renderLoading,
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-loading": InstanceType<typeof LoadingElement>;
  }
}
