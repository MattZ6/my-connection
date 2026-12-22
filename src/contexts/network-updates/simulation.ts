import {
  NetInfoCellularGeneration,
  type NetInfoState,
  NetInfoStateType,
} from "@react-native-community/netinfo";

/**
 * Fake network states for dev and preview builds, so every connection type,
 * signal quality and hint can be checked without changing the real network.
 * `checking` is the state before the first NetInfo read.
 */
export const SIMULATION_SCENARIOS = {
  wifi: [
    "wifi_excellent",
    "wifi_good",
    "wifi_fair",
    "wifi_weak",
    "wifi_2_4",
    "wifi_6",
  ],
  wifi_issues: [
    "wifi_no_internet",
    "wifi_slow_link",
    "wifi_metered",
    "wifi_hidden",
    "wifi_disconnected",
  ],
  cellular: [
    "cellular_5g",
    "cellular_4g_wifi_off",
    "cellular_3g",
    "cellular_no_internet",
  ],
  other: [
    "ethernet",
    "vpn",
    "bluetooth",
    "other",
    "offline",
    "unknown",
    "checking",
  ],
} as const;

export type SimulationGroup = keyof typeof SIMULATION_SCENARIOS;

export type SimulationScenario =
  (typeof SIMULATION_SCENARIOS)[SimulationGroup][number];

type WifiOptions = {
  strength: number;
  frequency: number;
  linkSpeed: number;
  ssid?: string | null;
  isInternetReachable?: boolean;
  isConnectionExpensive?: boolean;
};

function wifi({
  strength,
  frequency,
  linkSpeed,
  ssid = "Password is pizza 5G",
  isInternetReachable = true,
  isConnectionExpensive = false,
}: WifiOptions): NetInfoState {
  const isHidden = ssid === null;

  return {
    type: NetInfoStateType.wifi,
    isConnected: true,
    isInternetReachable,
    isWifiEnabled: true,
    details: {
      ssid,
      bssid: isHidden ? null : "a4:2b:b0:c1:7e:52",
      strength,
      frequency,
      linkSpeed,
      rxLinkSpeed: linkSpeed,
      txLinkSpeed: linkSpeed,
      ipAddress: "192.168.0.42",
      subnet: "255.255.255.0",
      isConnectionExpensive,
    },
  };
}

type CellularOptions = {
  generation: NetInfoCellularGeneration;
  isWifiEnabled?: boolean;
  isInternetReachable?: boolean;
};

function cellular({
  generation,
  isWifiEnabled = true,
  isInternetReachable = true,
}: CellularOptions): NetInfoState {
  return {
    type: NetInfoStateType.cellular,
    isConnected: true,
    isInternetReachable,
    isWifiEnabled,
    details: {
      cellularGeneration: generation,
      carrier: "Pizza Mobile",
      isConnectionExpensive: true,
    },
  };
}

function connected(
  type:
    | NetInfoStateType.ethernet
    | NetInfoStateType.vpn
    | NetInfoStateType.bluetooth
    | NetInfoStateType.other,
): NetInfoState {
  const base = {
    isConnected: true,
    isInternetReachable: true,
    isWifiEnabled: false,
  };

  if (type === NetInfoStateType.ethernet) {
    return {
      ...base,
      type,
      details: {
        ipAddress: "192.168.0.42",
        subnet: "255.255.255.0",
        isConnectionExpensive: false,
      },
    };
  }

  return { ...base, type, details: { isConnectionExpensive: false } };
}

function offline(isWifiEnabled: boolean): NetInfoState {
  return {
    type: NetInfoStateType.none,
    isConnected: false,
    isInternetReachable: false,
    isWifiEnabled,
    details: null,
  };
}

export function getSimulatedNetInfo(
  scenario: SimulationScenario,
): NetInfoState | null {
  switch (scenario) {
    case "wifi_excellent":
      return wifi({ strength: 92, frequency: 5180, linkSpeed: 866 });
    case "wifi_good":
      return wifi({ strength: 55, frequency: 5745, linkSpeed: 433 });
    case "wifi_fair":
      return wifi({ strength: 30, frequency: 5200, linkSpeed: 144 });
    case "wifi_weak":
      return wifi({ strength: 12, frequency: 5240, linkSpeed: 24 });
    case "wifi_2_4":
      return wifi({
        strength: 78,
        frequency: 2437,
        linkSpeed: 144,
        ssid: "Password is pizza 2.4G",
      });
    case "wifi_6":
      return wifi({ strength: 88, frequency: 5955, linkSpeed: 1201 });
    case "wifi_no_internet":
      return wifi({
        strength: 85,
        frequency: 5180,
        linkSpeed: 866,
        isInternetReachable: false,
      });
    case "wifi_slow_link":
      return wifi({ strength: 70, frequency: 5180, linkSpeed: 12 });
    case "wifi_metered":
      return wifi({
        strength: 80,
        frequency: 5180,
        linkSpeed: 433,
        isConnectionExpensive: true,
      });
    case "wifi_hidden":
      return wifi({
        strength: 75,
        frequency: 5180,
        linkSpeed: 866,
        ssid: null,
      });
    case "wifi_disconnected":
      return offline(true);
    case "cellular_5g":
      return cellular({ generation: NetInfoCellularGeneration["5g"] });
    case "cellular_4g_wifi_off":
      return cellular({
        generation: NetInfoCellularGeneration["4g"],
        isWifiEnabled: false,
      });
    case "cellular_3g":
      return cellular({ generation: NetInfoCellularGeneration["3g"] });
    case "cellular_no_internet":
      return cellular({
        generation: NetInfoCellularGeneration["4g"],
        isInternetReachable: false,
      });
    case "ethernet":
      return connected(NetInfoStateType.ethernet);
    case "vpn":
      return connected(NetInfoStateType.vpn);
    case "bluetooth":
      return connected(NetInfoStateType.bluetooth);
    case "other":
      return connected(NetInfoStateType.other);
    case "offline":
      return offline(false);
    case "unknown":
      return {
        type: NetInfoStateType.unknown,
        isConnected: null,
        isInternetReachable: null,
        details: null,
      };
    case "checking":
      return null;
  }
}

/** Every scenario in list order, with `null` (the real network) first. */
export const SIMULATION_ORDER: Array<SimulationScenario | null> = [
  null,
  ...Object.values(SIMULATION_SCENARIOS).flat(),
];

/** The scenario before or after the given one, wrapping around the ends. */
export function getAdjacentScenario(
  current: SimulationScenario | null,
  step: 1 | -1,
): SimulationScenario | null {
  const index = SIMULATION_ORDER.indexOf(current);
  const total = SIMULATION_ORDER.length;

  return SIMULATION_ORDER[(index + step + total) % total];
}
