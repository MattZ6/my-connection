import { StyleSheet } from "react-native";

export function getStyles() {
  return StyleSheet.create({
    androidButtonContainer: {
      // The icon button takes a 48dp touch target around its 24dp icon, so
      // this keeps the icon aligned with the screen's content edge.
      marginRight: -12,
    },
  });
}
