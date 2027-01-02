export interface TileProps {
  /** Level of the heading, so that it fits the outline of the page. Does not change its look. */
  level?: 2 | 3 | 4 | 5 | 6;
  /** Makes one tile stand out among others. Say why in words too, such as with a Tag. */
  highlighted?: boolean;
}

export const tileClass = ({ highlighted }: TileProps): string =>
  highlighted ? "kd-tile kd-tile--highlighted" : "kd-tile";
