import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

import { useAndroidRipple } from "@/hooks/use-android-ripple";
import { useStyles } from "@/hooks/use-styles";

import { scrollPressDelay } from "@/theme/android-ripple";

import { getStyles } from "./styles";

export type StepState = "done" | "active" | "locked";

type Props = {
  index: number;
  state: StepState;
  title: string;
  description: string;
  actionTitle?: string;
  onAction?: () => void;
};

export function StepRow({
  index,
  state,
  title,
  description,
  actionTitle,
  onAction,
}: Props) {
  const styles = useStyles(getStyles);
  const inverseRipple = useAndroidRipple("inverse");
  return (
    <View style={[styles.container, state === "locked" && styles.locked]}>
      {state === "done" ? (
        <SymbolView
          name={{ android: "check_circle", ios: "checkmark.circle.fill" }}
          size={22}
          tintColor={styles.doneIcon.tintColor}
          style={styles.leading}
        />
      ) : (
        <View
          style={[
            styles.leading,
            styles.number,
            state === "active" ? styles.numberActive : styles.numberLocked,
          ]}
        >
          <Text
            style={[
              styles.numberText,
              state === "active"
                ? styles.numberTextActive
                : styles.numberTextLocked,
            ]}
          >
            {index}
          </Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {state === "active" && !!actionTitle && !!onAction && (
        <Pressable
          onPress={onAction}
          android_disableSound
          android_ripple={inverseRipple}
          unstable_pressDelay={scrollPressDelay}
          accessibilityRole="button"
          style={styles.action}
        >
          <Text style={styles.actionText}>{actionTitle}</Text>
        </Pressable>
      )}
    </View>
  );
}
