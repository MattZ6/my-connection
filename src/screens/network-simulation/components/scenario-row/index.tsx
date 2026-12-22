import { SymbolView } from "expo-symbols";
import { useTranslation } from "react-i18next";

import { SettingsRow } from "@/components/ui/settings-row";

import type { SimulationScenario } from "@/contexts/network-updates/simulation";

import { useTheme } from "@/hooks/use-theme";

type Props = {
  /** `null` is the row that turns the simulation off. */
  scenario: SimulationScenario | null;
  isSelected: boolean;
  onSelect: (scenario: SimulationScenario | null) => void;
};

export function ScenarioRow({ scenario, isSelected, onSelect }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation("translation", {
    keyPrefix: "network_simulation",
  });

  return (
    <SettingsRow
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
      onPress={() => onSelect(scenario)}
      silent
    />
  );
}
