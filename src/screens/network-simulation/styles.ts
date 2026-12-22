import { StyleSheet } from "react-native";
import type { EdgeInsets } from "react-native-safe-area-context";

import { SEGMENT_GAP } from "@/theme/segments";
import type { ThemeConfig } from "@/theme/types";

export function getStyles(theme: ThemeConfig, insets: EdgeInsets) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface.base,
    },
    scrollContainer: {
      paddingTop: 24,
      paddingBottom: insets.bottom + 24,
      paddingHorizontal: 16,
    },
    header: {
      paddingBottom: 8,
    },
    nextHeader: {
      paddingTop: 24,
    },
    nextRow: {
      paddingTop: SEGMENT_GAP,
    },
  });
}
