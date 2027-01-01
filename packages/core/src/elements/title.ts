import "@despokd/kd-design-system/css/title.css";
import { titleClass, type TitleProps } from "../title.js";
import { define, h } from "./define.js";

/** @slot default The title. Keep it short. */
export const TitleElement = define<TitleProps>(
  "kd-title",
  { level: 2, size: "medium" },
  ({ level, size }, slot) =>
    h(`h${level}`, { class: titleClass({ size }) }, ...slot()),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-title": InstanceType<typeof TitleElement>;
  }
}
