import { StyleSheet } from "react-native";

import type { ThemeConfig } from "@/theme/types";

export function getStyles(theme: ThemeConfig) {
  return StyleSheet.create({
    container: {
      alignSelf: "center",
      borderRadius: theme.radii.full,
      overflow: "hidden",
    },
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      height: 32,
      paddingHorizontal: 12,
      borderRadius: theme.radii.full,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: theme.colors.border.default,
    },
    icon: {
      color: theme.colors.content.muted,
    },
    label: {
      fontFamily: theme.fontFamily.regular,
      fontSize: theme.fontSizes.label.fontSize,
      lineHeight: theme.fontSizes.label.lineHeight,
      color: theme.colors.content.muted,
    },
  });
}
