import "@despokd/kd-design-system/css/link-hub.css";
import {
  linkHubLine,
  linkHubPrompt,
  linkHubStyle,
  linkHubViewBox,
  type LinkHubProps,
} from "../link-hub.js";
import { define, h } from "./define.js";

/** A line needs the SVG namespace, which `h()` does not set. */
function line(index: number, count: number): SVGElement {
  const create = (tag: string) =>
    document.createElementNS("http://www.w3.org/2000/svg", tag);
  const svg = create("svg");
  svg.setAttribute("class", "kd-link-hub__line");
  svg.setAttribute("viewBox", linkHubViewBox(count));
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  const path = create("path");
  path.setAttribute("d", linkHubLine(index, count));
  svg.append(path);
  return svg;
}

/** @slot media What all links belong to, such as an Avatar with the size `fill`. */
export const LinkHubElement = define<LinkHubProps>(
  "kd-link-hub",
  { links: [], prompt: linkHubPrompt },
  ({ links, prompt = linkHubPrompt }, slot) =>
    h(
      "div",
      { class: "kd-link-hub", style: linkHubStyle(links, prompt) },
      h(
        "div",
        { class: "kd-link-hub__body" },
        h("div", { class: "kd-link-hub__media" }, ...slot("media")),
        h(
          "ul",
          { class: "kd-link-hub__list" },
          ...links.map(({ label, href, description, rel }, index) =>
            h(
              "li",
              { class: "kd-link-hub__item" },
              h(
                "a",
                { class: "kd-link-hub__link", href, rel },
                h(
                  "span",
                  { class: "kd-link-hub__text" },
                  h("span", { class: "kd-link-hub__label" }, label),
                  description !== undefined && " ",
                  description !== undefined &&
                    h(
                      "span",
                      { class: "kd-link-hub__description" },
                      description,
                    ),
                ),
              ),
              line(index, links.length),
              h(
                "span",
                { class: "kd-link-hub__name", "aria-hidden": "true" },
                label,
              ),
            ),
          ),
        ),
        h(
          "div",
          { class: "kd-link-hub__board", "aria-hidden": "true" },
          prompt,
        ),
      ),
    ),
);

declare global {
  interface HTMLElementTagNameMap {
    "kd-link-hub": InstanceType<typeof LinkHubElement>;
  }
}
