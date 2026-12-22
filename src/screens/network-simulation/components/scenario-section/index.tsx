import { SymbolView } from "expo-symbols";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import { SettingsRow } from "@/components/ui/settings-row";
import { SettingsSection } from "@/components/ui/settings-section";

import {
  SIMULATION_SCENARIOS,
  type SimulationGroup,
  type SimulationScenario,
} from "@/contexts/network-updates/simulation";

import { useHaptics } from "@/hooks/use-haptics";
import { useNetworkUpdates } from "@/hooks/use-network-updates";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  /** `real` is the single row that turns the simulation off. */
  group: SimulationGroup | "real";
};

export function ScenarioSection({ group }: Props) {
  const { colors } = useTheme();
  const { performSelectFeedback } = useHaptics();
  const { simulation, changeSimulation } = useNetworkUpdates();
  const { t } = useTranslation("translation", {
    keyPrefix: "network_simulation",
  });

  const handleSelect = useCallback(
    (scenario: SimulationScenario | null) => {
      performSelectFeedback();
      changeSimulation(scenario);
    },
    [changeSimulation, performSelectFeedback],
  );

  const scenarios: Array<SimulationScenario | null> =
    group === "real" ? [null] : [...SIMULATION_SCENARIOS[group]];

  return (
    <SettingsSection title={t(`groups.${group}`)}>
      {scenarios.map((scenario) => {
        const isSelected = simulation === scenario;

        return (
          <SettingsRow
            key={scenario ?? "real"}
            label={t(scenario ? `scenarios.${scenario}` : "real.title")}
            description={
              scenario ? t(`descriptions.${scenario}`) : t("real.description")
            }
            trailing="none"
            control={
              isSelected ? (
                <SymbolView
                  name={{ android: "check", ios: "checkmark" }}
                  size={22}
                  tintColor={colors.content.base}
                />
              ) : null
            }
            selected={isSelected}
            onPress={() => handleSelect(scenario)}
            silent
          />
        );
      })}
    </SettingsSection>
  );
}
