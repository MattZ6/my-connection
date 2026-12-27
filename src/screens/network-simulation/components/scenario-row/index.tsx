import { useTranslation } from "react-i18next";

import { SelectionCheck } from "@/components/ui/selection-check";
import { SettingsRow } from "@/components/ui/settings-row";

import type { SimulationScenario } from "@/contexts/network-updates/simulation";

type Props = {
  /** `null` is the row that turns the simulation off. */
  scenario: SimulationScenario | null;
  isSelected: boolean;
  onSelect: (scenario: SimulationScenario | null) => void;
};

export function ScenarioRow({ scenario, isSelected, onSelect }: Props) {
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
        <SelectionCheck key={scenario ?? "real"} isSelected={isSelected} />
      }
      selected={isSelected}
      onPress={() => onSelect(scenario)}
      silent
    />
  );
}
