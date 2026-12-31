import type { NativeColorValue } from "react-native";

type AndroidRipple = {
  color?: NativeColorValue | string;
  borderless?: boolean;
  radius?: number;
  foreground?: boolean;
  alpha?: number;
};

export const androidRippleConfig: AndroidRipple = {
  foreground: true,
  color: "#0000001A",
};

/**
 * Delay (ms) before a pressable inside a scroll view shows its pressed state.
 * Same as Android's tap timeout (`ViewConfiguration.getTapTimeout`), so a touch
 * that turns into a scroll is cancelled before the ripple shows up.
 */
export const scrollPressDelay = 100;
