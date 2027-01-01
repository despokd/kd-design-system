export interface LinkHubLink {
  label: string;
  href: string;
  /** A second, smaller line, such as the address. */
  description?: string;
  rel?: string;
}

export interface LinkHubProps {
  /** Best with four to ten links. */
  links: LinkHubLink[];
  /** Stands on the board until someone points at a link. Only seen, not read out, and only where there is room. */
  prompt?: string;
}

export const linkHubPrompt = "Choose a link";

/** Units of the lines' drawing: its width, and the height of one row. */
const width = 400;
const row = 70;

export const linkHubViewBox = (count: number): string =>
  `0 0 ${width} ${row * count}`;

/**
 * The line from the middle of the left edge to row `index` on the right. The
 * lines start as a bundle. The outer ones leave it first, so none cross.
 */
export function linkHubLine(index: number, count: number): string {
  const middle = (count - 1) / 2;
  const gap = Math.min(9, 120 / Math.max(count - 1, 1));
  const start = (row * count) / 2 + (index - middle) * gap;
  const end = row * (index + 0.5);
  const rank = middle - Math.abs(index - middle);
  const bend = 36 + rank * (140 / Math.max(middle, 1));
  const arrive = Math.min(bend + Math.abs(end - start), width - 20);
  return `M0 ${start}H${bend}L${arrive} ${end}H${width}`;
}

/** Number of characters the board has to hold, for the size of its text. */
export const linkHubStyle = (links: LinkHubLink[], prompt: string): string =>
  `--kd-link-hub-length: ${Math.max(
    prompt.length,
    ...links.map(({ label }) => label.length),
  )}`;
