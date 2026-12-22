import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { useHaptics } from "@/hooks/use-haptics";
import { useNetworkUpdates } from "@/hooks/use-network-updates";
import { useStyles } from "@/hooks/use-styles";

import { androidRippleConfig } from "@/theme/android-ripple";

import { getStyles } from "./styles";

/** Tells that the screen shows a fake network; opens the simulation list. */
export function SimulationBadge() {
  const styles = useStyles(getStyles);
  const router = useRouter();
  const { performTapFeedback } = useHaptics();
  const { simulation } = useNetworkUpdates();
  const { t } = useTranslation();

  if (!simulation) {
    return null;
  }

  const handlePress = () => {
    performTapFeedback();
    router.navigate("/settings/network-simulation");
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.badge}
        android_disableSound
        android_ripple={androidRippleConfig}
        onPress={handlePress}
        accessibilityRole="button"
      >
        <SymbolView
          name={{ android: "science", ios: "flask" }}
          size={16}
          tintColor={styles.icon.color}
        />
        <Text style={styles.label}>
          {t("home.simulation_badge", {
            scenario: t(`network_simulation.scenarios.${simulation}`),
          })}
        </Text>
      </Pressable>
    </View>
  );
}
