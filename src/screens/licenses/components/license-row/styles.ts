import { StyleSheet } from "react-native";

import type { ThemeConfig } from "@/theme/types";

export function getStyles(theme: ThemeConfig) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
      minHeight: 60,
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
    content: {
      flex: 1,
    },
    name: {
      fontFamily: theme.fontFamily.regular,
      fontSize: theme.fontSizes.body.fontSize,
      lineHeight: theme.fontSizes.body.lineHeight,
      color: theme.colors.content.base,
    },
    scope: {
      color: theme.colors.content.muted,
    },
    details: {
      fontFamily: theme.fontFamily.regular,
      fontSize: theme.fontSizes.bodySmall.fontSize,
      lineHeight: theme.fontSizes.bodySmall.lineHeight,
      color: theme.colors.content.muted,
    },
    version: {
      fontFamily: theme.fontFamily.mono.regular,
      fontSize: theme.fontSizes.label.fontSize,
      color: theme.colors.content.muted,
    },
    icon: {
      tintColor: theme.colors.content.muted,
    },
  });
}
