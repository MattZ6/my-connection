import { StyleSheet } from "react-native";

import type { ThemeConfig } from "@/theme/types";

export function getStyles(theme: ThemeConfig) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "center",
      gap: 4,
      padding: 4,
      borderRadius: theme.radii.full,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: theme.colors.border.default,
    },
    clip: {
      borderRadius: theme.radii.full,
      overflow: "hidden",
    },
    arrow: {
      width: 32,
      height: 32,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radii.full,
    },
    label: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      height: 32,
      paddingHorizontal: 8,
      borderRadius: theme.radii.full,
    },
    icon: {
      color: theme.colors.content.muted,
    },
    text: {
      fontFamily: theme.fontFamily.regular,
      fontSize: theme.fontSizes.label.fontSize,
      lineHeight: theme.fontSizes.label.lineHeight,
      color: theme.colors.content.muted,
    },
  });
}
