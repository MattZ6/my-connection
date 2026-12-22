import { Link } from "expo-router";
import { useTranslation } from "react-i18next";

import { SettingsRow } from "@/components/ui/settings-row";
import { SettingsSection } from "@/components/ui/settings-section";

import { useNetworkUpdates } from "@/hooks/use-network-updates";

import { isTestingBuild } from "@/utils/environment";

/** Testing tools, only shown in dev and preview builds. */
export function TestingSection() {
  const { t } = useTranslation();
  const { simulation } = useNetworkUpdates();

  if (!isTestingBuild) {
    return null;
  }

  return (
    <SettingsSection title={t("settings.sections.testing.title")}>
      <Link href="/settings/network-simulation" asChild>
        <SettingsRow
          label={t("settings.sections.testing.links.network_simulation.title")}
          icon={{ android: "science", ios: "flask" }}
          value={
            simulation
              ? t(`network_simulation.scenarios.${simulation}`)
              : t("settings.sections.testing.links.network_simulation.off")
          }
        />
      </Link>
    </SettingsSection>
  );
}
