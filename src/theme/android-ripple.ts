import type { ColorValue } from "react-native";

import type { Colors } from "./semantic/colors";

export type AndroidRipple = {
  color?: ColorValue;
  borderless?: boolean;
  radius?: number;
  foreground?: boolean;
  alpha?: number;
};

/**
 * What the pressed element looks like, which decides the ripple color.
 *
 * - `content`: rows, chips and outlined buttons on a surface. The ripple uses
 *   the content color, so it darkens in the light theme and lightens in the
 *   dark theme.
 * - `inverse`: filled buttons (content color as background). The ripple uses
 *   the surface color, the same as their label.
 */
export type RippleTone = "content" | "inverse";

/**
 * Opacity of the pressed state, like Material 3's state layers (the ripple
 * takes the color of the element's content, at a low opacity).
 */
export const RIPPLE_ALPHA = 0.12;

export function getRippleColor(colors: Colors, tone: RippleTone): ColorValue {
  switch (tone) {
    case "inverse":
      return colors.surface.base;
    default:
      return colors.content.base;
  }
}

/**
 * Delay (ms) before a pressable inside a scroll view shows its pressed state.
 * Same as Android's tap timeout (`ViewConfiguration.getTapTimeout`), so a touch
 * that turns into a scroll is cancelled before the ripple shows up.
 */
export const scrollPressDelay = 100;
