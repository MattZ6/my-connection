import type { NetInfoState } from "@react-native-community/netinfo";
import type { ReactNode } from "react";

import type { SimulationScenario } from "./simulation";

export namespace NetworkUpdatesContextTypes {
  export type UpdateFrequency = "5s" | "15s" | "30s" | "60s";

  export type Context = {
    netInfo: NetInfoState | null;
    /** Active fake network state (dev and preview builds only). */
    simulation: SimulationScenario | null;
    changeSimulation: (scenario: SimulationScenario | null) => void;
    automaticUpdatesOn: boolean;
    updateFrequency: UpdateFrequency;
    lastUpdated: Date | null;
    toggleAutomaticUpdates: () => void;
    changeUpdateFrequency: (value: UpdateFrequency) => void;
    refresh: () => Promise<void>;
  };
}

export namespace NetworkUpdatesProviderTypes {
  export type Props = {
    children: ReactNode;
    defaultAutomaticUpdatesEnabled: boolean;
    defaultUpdateFrequency: NetworkUpdatesContextTypes.UpdateFrequency;
  };
}
