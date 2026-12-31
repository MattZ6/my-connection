import { useMemo } from "react";

import {
  type AndroidRipple,
  getRippleColor,
  RIPPLE_ALPHA,
  type RippleTone,
} from "@/theme/android-ripple";

import { useTheme } from "./use-theme";

/**
 * Ripple for a `Pressable`, colored from the current theme (light, dark or
 * Dynamic Colors) and the kind of element (see `RippleTone`).
 */
export function useAndroidRipple(tone: RippleTone = "content"): AndroidRipple {
  const { colors } = useTheme();

  const color = getRippleColor(colors, tone);

  return useMemo(
    () => ({ foreground: true, color, alpha: RIPPLE_ALPHA }),
    [color],
  );
}
