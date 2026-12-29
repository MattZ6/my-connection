import { LegendList } from "@legendapp/list/react-native";
import { Stack } from "expo-router";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  SettingsSectionHeader,
  SettingsSectionItem,
} from "@/components/ui/settings-section";

import {
  SIMULATION_SCENARIOS,
  type SimulationGroup,
  type SimulationScenario,
} from "@/contexts/network-updates/simulation";

import { useHaptics } from "@/hooks/use-haptics";
import { useNetworkUpdates } from "@/hooks/use-network-updates";
import { useStyles } from "@/hooks/use-styles";
import { useTheme } from "@/hooks/use-theme";

import { ScenarioRow } from "./components/scenario-row";

import { getStyles } from "./styles";

type Group = SimulationGroup | "real";

type ListItem =
  | { kind: "header"; key: string; group: Group; isFirst: boolean }
  | {
      kind: "row";
      key: string;
      scenario: SimulationScenario | null;
      index: number;
      total: number;
    };

const GROUPS: Array<[Group, ReadonlyArray<SimulationScenario | null>]> = [
  ["real", [null]],
  ...(Object.entries(SIMULATION_SCENARIOS) as Array<
    [SimulationGroup, ReadonlyArray<SimulationScenario>]
  >),
];

/** Section headers and rows in one flat list, so LegendList can render it. */
const ITEMS: ListItem[] = GROUPS.flatMap(([group, scenarios], groupIndex) => [
  {
    kind: "header" as const,
    key: `header-${group}`,
    group,
    isFirst: groupIndex === 0,
  },
  ...scenarios.map((scenario, index) => ({
    kind: "row" as const,
    key: scenario ?? "real",
    scenario,
    index,
    total: scenarios.length,
  })),
]);

export function NetworkSimulationScreen() {
  const { colors, fontFamily } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useStyles((s) => getStyles(s, insets));
  const { performSelectFeedback } = useHaptics();
  const { simulation, changeSimulation } = useNetworkUpdates();
  const { t } = useTranslation();

  const handleSelect = useCallback(
    (scenario: SimulationScenario | null) => {
      if (scenario === simulation) {
        return;
      }

      performSelectFeedback();
      changeSimulation(scenario);
    },
    [simulation, changeSimulation, performSelectFeedback],
  );

  const renderItem = useCallback(
    ({ item }: { item: ListItem }) => {
      if (item.kind === "header") {
        return (
          <View style={[styles.header, !item.isFirst && styles.nextHeader]}>
            <SettingsSectionHeader
              title={t(`network_simulation.groups.${item.group}`)}
            />
          </View>
        );
      }

      return (
        <View style={item.index > 0 && styles.nextRow}>
          <SettingsSectionItem index={item.index} total={item.total}>
            <ScenarioRow
              scenario={item.scenario}
              isSelected={simulation === item.scenario}
              onSelect={handleSelect}
            />
          </SettingsSectionItem>
        </View>
      );
    },
    [styles, t, simulation, handleSelect],
  );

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

      <LegendList
        data={ITEMS}
        extraData={simulation}
        keyExtractor={(item) => item.key}
        getItemType={(item) => item.kind}
        renderItem={renderItem}
        estimatedItemSize={64}
        contentInsetAdjustmentBehavior="automatic"
        fadingEdgeLength={32}
        style={styles.container}
        contentContainerStyle={styles.scrollContainer}
        recycleItems
      />
    </>
  );
}
