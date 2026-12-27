import { SymbolView } from "expo-symbols";
import { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { useTheme } from "@/hooks/use-theme";

const SIZE = 22;
const ENTER_DURATION = 180;
const EXIT_DURATION = 100;
const ENTER_SCALE = 0.6;

type Props = {
  /** Shows the check; it animates only when this changes after mount. */
  isSelected: boolean;
};

/**
 * Trailing check of a selection row (theme, language etc.). Pops in with
 * scale + fade when the row becomes selected and fades out when it stops
 * being selected. Runs on the UI thread and only touches transform and
 * opacity, so the rest of the row never re-lays out.
 *
 * It always takes its slot, so the row's text doesn't reflow on select.
 * In recycled lists, give it a `key` with the item's id so a recycled row
 * jumps to its state instead of animating.
 */
export function SelectionCheck({ isSelected }: Props) {
  const { colors } = useTheme();
  const opacity = useSharedValue(isSelected ? 1 : 0);
  const scale = useSharedValue(1);
  const wasSelected = useRef(isSelected);

  useEffect(() => {
    if (wasSelected.current === isSelected) {
      return;
    }

    wasSelected.current = isSelected;

    if (isSelected) {
      const config = {
        duration: ENTER_DURATION,
        easing: Easing.out(Easing.cubic),
        reduceMotion: ReduceMotion.System,
      };

      scale.value = ENTER_SCALE;
      scale.value = withTiming(1, config);
      opacity.value = withTiming(1, config);
    } else {
      opacity.value = withTiming(0, {
        duration: EXIT_DURATION,
        reduceMotion: ReduceMotion.System,
      });
    }
  }, [isSelected, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[styles.container, animatedStyle]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <SymbolView
        name={{ android: "check", ios: "checkmark" }}
        size={SIZE}
        tintColor={colors.content.base}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SIZE,
    height: SIZE,
  },
});
