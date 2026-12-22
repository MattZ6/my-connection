import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import { Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SIMULATION_SCENARIOS } from "@/contexts/network-updates/simulation";

import { useStyles } from "@/hooks/use-styles";
import { useTheme } from "@/hooks/use-theme";

import { ScenarioSection } from "./components/scenario-section";

import { getStyles } from "./styles";

const GROUPS = Object.keys(SIMULATION_SCENARIOS) as Array<
  keyof typeof SIMULATION_SCENARIOS
>;

export function NetworkSimulationScreen() {
  const { colors, fontFamily } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useStyles((s) => getStyles(s, insets));
  const { t } = useTranslation();

  return (
    <>
      <Stack.Screen.BackButton displayMode="minimal" />
      <Stack.Screen.Title
        style={{
          fontFamily: Platform.select({
            android: fontFamily.semiBold,
            ios: fontFamily.semiBold,
          }),
          color: colors.content.base.toString(),
        }}
      >
        {t("network_simulation.meta.title")}
      </Stack.Screen.Title>

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        fadingEdgeLength={32}
        style={styles.container}
        contentContainerStyle={styles.scrollContainer}
      >
        <ScenarioSection group="real" />

        {GROUPS.map((group) => (
          <ScenarioSection key={group} group={group} />
        ))}
      </ScrollView>
    </>
  );
}
