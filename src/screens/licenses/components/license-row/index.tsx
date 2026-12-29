import { SymbolView } from "expo-symbols";
import {
  type GestureResponderEvent,
  Pressable,
  Text,
  View,
} from "react-native";

import { useStyles } from "@/hooks/use-styles";

import { androidRippleConfig } from "@/theme/android-ripple";

import { getStyles } from "./styles";

type Props = {
  name: string;
  version: string | null;
  licenses: string;
  onPress?: ((event: GestureResponderEvent) => void) | null;
};

export function LicenseRow({ name, version, licenses, onPress }: Props) {
  const styles = useStyles(getStyles);

  const details = [version, licenses].filter(Boolean).join(" · ");

  const scopeSeparator = name.startsWith("@") ? name.indexOf("/") : -1;
  const scope = scopeSeparator > 0 ? name.substring(0, scopeSeparator) : null;
  const packageName = scope ? name.substring(scopeSeparator + 1) : name;

  return (
    <Pressable
      android_disableSound
      android_ripple={androidRippleConfig}
      accessibilityRole="link"
      accessibilityLabel={`${name}, ${details}`}
      onPress={onPress ?? undefined}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.name}>
          {scope ? <Text style={styles.scope}>{scope}/</Text> : null}
          {packageName}
        </Text>

        <Text style={styles.details}>
          {version ? (
            <>
              <Text style={styles.version}>{version}</Text>
              {" · "}
            </>
          ) : null}
          {licenses}
        </Text>
      </View>

      <SymbolView
        name={{ android: "arrow_outward", ios: "arrow.up.right" }}
        size={18}
        tintColor={styles.icon.tintColor}
      />
    </Pressable>
  );
}
