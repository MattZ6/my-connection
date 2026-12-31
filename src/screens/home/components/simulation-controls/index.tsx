import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { getAdjacentScenario } from "@/contexts/network-updates/simulation";
import { useAndroidRipple } from "@/hooks/use-android-ripple";
import { useHaptics } from "@/hooks/use-haptics";
import { useNetworkUpdates } from "@/hooks/use-network-updates";
import { useStyles } from "@/hooks/use-styles";

import { scrollPressDelay } from "@/theme/android-ripple";

import { isTestingBuild } from "@/utils/environment";

import { getStyles } from "./styles";

/**
 * Dev and preview only: steps through the simulated network states right on
 * the Home, so the ring, numbers and header can be watched as they change.
 * The label opens the full list.
 */
export function SimulationControls() {
  const styles = useStyles(getStyles);
  const ripple = useAndroidRipple();
  const router = useRouter();
  const { performSelectFeedback } = useHaptics();
  const { simulation, changeSimulation } = useNetworkUpdates();
  const { t } = useTranslation();

  if (!isTestingBuild) {
    return null;
  }

  const handleStep = (step: 1 | -1) => {
    performSelectFeedback();
    changeSimulation(getAdjacentScenario(simulation, step));
  };

  const handleOpenList = () => {
    router.navigate("/settings/network-simulation");
  };

  const label = simulation
    ? t("home.simulation.active", {
        scenario: t(`network_simulation.scenarios.${simulation}`),
      })
    : t("network_simulation.real.title");

  return (
    <View style={styles.container}>
      <View style={styles.clip}>
        <Pressable
          style={styles.arrow}
          android_disableSound
          android_ripple={ripple}
          unstable_pressDelay={scrollPressDelay}
          onPress={() => handleStep(-1)}
          accessibilityRole="button"
          accessibilityLabel={t("home.simulation.previous")}
        >
          <SymbolView
            name={{ android: "chevron_left", ios: "chevron.left" }}
            size={20}
            tintColor={styles.icon.color}
          />
        </Pressable>
      </View>

      <View style={styles.clip}>
        <Pressable
          style={styles.label}
          android_disableSound
          android_ripple={ripple}
          unstable_pressDelay={scrollPressDelay}
          onPress={handleOpenList}
          accessibilityRole="button"
        >
          <SymbolView
            name={{ android: "science", ios: "flask" }}
            size={16}
            tintColor={styles.icon.color}
          />
          <Text style={styles.text}>{label}</Text>
        </Pressable>
      </View>

      <View style={styles.clip}>
        <Pressable
          style={styles.arrow}
          android_disableSound
          android_ripple={ripple}
          unstable_pressDelay={scrollPressDelay}
          onPress={() => handleStep(1)}
          accessibilityRole="button"
          accessibilityLabel={t("home.simulation.next")}
        >
          <SymbolView
            name={{ android: "chevron_right", ios: "chevron.right" }}
            size={20}
            tintColor={styles.icon.color}
          />
        </Pressable>
      </View>
    </View>
  );
}
