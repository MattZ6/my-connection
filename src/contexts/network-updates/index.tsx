import NetInfo, {
  type NetInfoState,
  NetInfoStateType,
} from "@react-native-community/netinfo";
import * as Sentry from "@sentry/react-native";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useIsAppActive } from "@/hooks/use-is-app-active";

import { getWifiDetails, type WifiDetails } from "@/libs/wifi-details";

import { SettingsRepository } from "@/repositories/settings";

import { isTestingBuild } from "@/utils/environment";

import { getSimulatedNetwork, type SimulationScenario } from "./simulation";

import type {
  NetworkUpdatesContextTypes,
  NetworkUpdatesProviderTypes,
} from "./types";

export const NetworkUpdatesContext = createContext(
  {} as NetworkUpdatesContextTypes.Context,
);

NetInfo.configure({ shouldFetchWiFiSSID: true });

export function NetworkUpdatesProvider({
  children,
  defaultAutomaticUpdatesEnabled,
  defaultUpdateFrequency,
}: NetworkUpdatesProviderTypes.Props) {
  const isRefreshingRef = useRef(false);

  const isAppActive = useIsAppActive();
  const isAppActiveRef = useRef(isAppActive);
  isAppActiveRef.current = isAppActive;

  const [netInfo, setNetInfo] = useState<NetInfoState | null>(null);
  const [wifiDetails, setWifiDetails] = useState<WifiDetails | null>(null);
  const readIdRef = useRef(0);
  const [automaticUpdatesOn, setAutomaticUpdatesOn] = useState(() => {
    const storedValue =
      SettingsRepository.getNetworkAutomaticUpdatesEnabledValue();

    if (storedValue === null) {
      return defaultAutomaticUpdatesEnabled;
    }

    return storedValue;
  });
  const [updateFrequency, setUpdateFrequency] =
    useState<NetworkUpdatesContextTypes.UpdateFrequency>(() => {
      const storedValue =
        SettingsRepository.getNetworkAutomaticUpdatesFrequencyValue();

      if (storedValue === null) {
        return defaultUpdateFrequency;
      }

      return storedValue;
    });
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Kept in memory only: restarting the app goes back to the real network.
  const [simulation, setSimulation] = useState<SimulationScenario | null>(null);
  const simulationRef = useRef(simulation);

  const changeSimulation = useCallback(
    (scenario: SimulationScenario | null) => {
      if (!isTestingBuild) {
        return;
      }

      simulationRef.current = scenario;
      setSimulation(scenario);

      if (scenario) {
        setLastUpdated(new Date());
      } else {
        NetInfo.refresh();
      }
    },
    [],
  );

  const toggleAutomaticUpdates = useCallback(() => {
    setAutomaticUpdatesOn((prev) => !prev);
  }, []);

  const changeUpdateFrequency = useCallback(
    (value: NetworkUpdatesContextTypes.UpdateFrequency) => {
      setUpdateFrequency(value);
    },
    [],
  );

  const refresh = useCallback(async () => {
    if (simulationRef.current) {
      setLastUpdated(new Date());
      return;
    }

    await NetInfo.refresh();
  }, []);

  const safeRefresh = useCallback(async () => {
    if (isRefreshingRef.current) {
      return;
    }

    isRefreshingRef.current = true;

    try {
      await refresh();
    } finally {
      isRefreshingRef.current = false;
    }
  }, [refresh]);

  useEffect(() => {
    // Nothing runs while the app is away (readings there are ignored too).
    if (!isAppActive) {
      return;
    }

    // Coming back to the app (even with automatic updates off) or changing
    // the update settings reads right away, so the screen is never stale.
    safeRefresh();

    if (!automaticUpdatesOn) {
      return;
    }

    const intervalDuration = mapUpdateFrequencyToMilliseconds(updateFrequency);
    const intervalId = setInterval(safeRefresh, intervalDuration);

    return () => clearInterval(intervalId);
  }, [automaticUpdatesOn, updateFrequency, safeRefresh, isAppActive]);

  useEffect(() => {
    // Every NetInfo reading (refreshes included) also reads the Wi-Fi details
    // NetInfo does not share, so both always describe the same moment.
    const unsubscribe = NetInfo.addEventListener(async (state) => {
      // Network changes still arrive while the app is away. They are skipped
      // (no Wi-Fi details read, no re-render): coming back reads again.
      if (!isAppActiveRef.current) {
        return;
      }

      const readId = ++readIdRef.current;

      const details =
        state.type === NetInfoStateType.wifi ? await readWifiDetails() : null;

      // A newer reading came in while this one waited.
      if (readId !== readIdRef.current) {
        return;
      }

      setNetInfo(state);
      setWifiDetails(details);

      if (!simulationRef.current) {
        setLastUpdated(new Date());
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(
    () =>
      SettingsRepository.saveNetworkAutomaticUpdatesEnabled(automaticUpdatesOn),
    [automaticUpdatesOn],
  );

  useEffect(
    () =>
      SettingsRepository.saveNetworkAutomaticUpdatesFrequency(updateFrequency),
    [updateFrequency],
  );

  const simulatedNetwork = useMemo(
    () => (simulation ? getSimulatedNetwork(simulation) : null),
    [simulation],
  );

  const contextValue = useMemo<NetworkUpdatesContextTypes.Context>(
    () => ({
      netInfo: simulatedNetwork ? simulatedNetwork.netInfo : netInfo,
      wifiDetails: simulatedNetwork
        ? simulatedNetwork.wifiDetails
        : wifiDetails,
      simulation,
      changeSimulation,
      automaticUpdatesOn,
      updateFrequency,
      lastUpdated,
      toggleAutomaticUpdates,
      changeUpdateFrequency,
      refresh,
    }),
    [
      netInfo,
      wifiDetails,
      simulation,
      simulatedNetwork,
      changeSimulation,
      automaticUpdatesOn,
      updateFrequency,
      lastUpdated,
      toggleAutomaticUpdates,
      changeUpdateFrequency,
      refresh,
    ],
  );

  return (
    <NetworkUpdatesContext.Provider value={contextValue}>
      {children}
    </NetworkUpdatesContext.Provider>
  );
}

let hasReportedWifiDetailsError = false;

/**
 * The extra Wi-Fi details are optional: when reading them fails, only their
 * rows are left out of the details.
 */
async function readWifiDetails() {
  try {
    return await getWifiDetails();
  } catch (error) {
    // Readings repeat every few seconds, so one report is enough. Only reaches
    // Sentry when crash reports are on (no-op otherwise).
    if (!hasReportedWifiDetailsError) {
      hasReportedWifiDetailsError = true;
      Sentry.captureException(error);
    }

    return null;
  }
}

function mapUpdateFrequencyToMilliseconds(
  frequency: NetworkUpdatesContextTypes.UpdateFrequency,
) {
  switch (frequency) {
    case "5s":
      return 5 * 1000;

    case "15s":
      return 15 * 1000;

    case "30s":
      return 30 * 1000;

    case "60s":
      return 60 * 1000;

    default:
      throw new Error(`Frequency ${frequency} not implemented`);
  }
}
