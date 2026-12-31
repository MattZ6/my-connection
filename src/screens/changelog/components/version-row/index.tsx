import { SymbolView } from "expo-symbols";
import { Pressable, Text } from "react-native";

import { useAndroidRipple } from "@/hooks/use-android-ripple";
import { useStyles } from "@/hooks/use-styles";

import { scrollPressDelay } from "@/theme/android-ripple";

import { getStyles } from "./styles";

type Props = {
  version: string;
  title: string;
  onPress: () => void;
};

export function VersionRow({ version, title, onPress }: Props) {
  const styles = useStyles(getStyles);
  const ripple = useAndroidRipple();

  return (
    <Pressable
      android_disableSound
      android_ripple={ripple}
      unstable_pressDelay={scrollPressDelay}
      accessibilityRole="button"
      accessibilityLabel={`${version}, ${title}`}
      onPress={onPress}
      style={styles.container}
    >
      <Text style={styles.version}>{version}</Text>

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      <SymbolView
        name={{ android: "chevron_right", ios: "chevron.right" }}
        size={20}
        tintColor={styles.chevron.tintColor}
      />
    </Pressable>
  );
}
