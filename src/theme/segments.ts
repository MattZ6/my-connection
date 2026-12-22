import { radii } from "./tokens/radii";

/**
 * Cards with several rows are drawn as separate segments (Material 3 lists):
 * every row has small corners, the first and last rows keep the card's
 * corners, and a gap shows the background between them.
 */
export const SEGMENT_GAP = 4;
export const SEGMENT_RADIUS = radii["3"];

type Corners = {
  topStart: number;
  topEnd: number;
  bottomStart: number;
  bottomEnd: number;
};

/** Corner radii of the row at `index` in a card of `total` rows. */
export function getSegmentCorners(
  index: number,
  total: number,
  outerRadius: number,
): Corners {
  const top = index === 0 ? outerRadius : SEGMENT_RADIUS;
  const bottom = index === total - 1 ? outerRadius : SEGMENT_RADIUS;

  return { topStart: top, topEnd: top, bottomStart: bottom, bottomEnd: bottom };
}
