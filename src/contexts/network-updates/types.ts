import type { NetInfoState } from "@react-native-community/netinfo";
import type { ReactNode } from "react";

import type { WifiDetails } from "@/libs/wifi-details";

import type { SimulationScenario } from "./simulation";

export namespace NetworkUpdatesContextTypes {
  export type UpdateFrequency = "5s" | "15s" | "30s" | "60s";

  export type Context = {
    netInfo: NetInfoState | null;
    /**
     * Signal in dBm, standard and security of the current Wi-Fi, which
     * NetInfo does not share. Null when not on Wi-Fi or not available.
     */
    wifiDetails: WifiDetails | null;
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
