import { SymbolView } from "expo-symbols";
import {
  type GestureResponderEvent,
  Pressable,
  Text,
  View,
} from "react-native";

import { useAndroidRipple } from "@/hooks/use-android-ripple";
import { useStyles } from "@/hooks/use-styles";

import { scrollPressDelay } from "@/theme/android-ripple";

import { getStyles } from "./styles";

/** "MIT AND OFL-1.1" → "MIT + OFL-1.1", same as the website. */
function formatLicenses(value: string) {
  return value.replace(/\s+AND\s+/g, " + ").replace(/^\((.*)\)$/, "$1");
}

type Props = {
  name: string;
  version: string | null;
  licenses: string;
  onPress?: ((event: GestureResponderEvent) => void) | null;
};

export function LicenseRow({ name, version, licenses, onPress }: Props) {
  const styles = useStyles(getStyles);
  const ripple = useAndroidRipple();

  const details = [version, formatLicenses(licenses)]
    .filter(Boolean)
    .join(" · ");

  return (
    <Pressable
      android_disableSound
      android_ripple={ripple}
      unstable_pressDelay={scrollPressDelay}
      accessibilityRole="link"
      accessibilityLabel={`${name}, ${details}`}
      onPress={onPress ?? undefined}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.name}>
          {name}
          {version ? <Text style={styles.version}> {version}</Text> : null}
        </Text>

        <Text style={styles.details}>{formatLicenses(licenses)}</Text>
      </View>

      <SymbolView
        name={{ android: "arrow_outward", ios: "arrow.up.right" }}
        size={18}
        tintColor={styles.icon.tintColor}
      />
    </Pressable>
  );
}
