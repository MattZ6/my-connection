import {
  NetInfoCellularGeneration,
  type NetInfoState,
  NetInfoStateType,
} from "@react-native-community/netinfo";

import type {
  WifiDetails,
  WifiSecurity,
  WifiStandard,
} from "@/libs/wifi-details";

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
    "wifi_7",
    "wifi_near_router",
  ],
  wifi_issues: [
    "wifi_no_internet",
    "wifi_slow_link",
    "wifi_metered",
    "wifi_hidden",
    "wifi_open",
    "wifi_wep",
    "wifi_old_android",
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

/** A fake reading: what NetInfo and the Wi-Fi details module would report. */
export type SimulatedNetwork = {
  netInfo: NetInfoState | null;
  wifiDetails: WifiDetails | null;
};

/**
 * The dBm that Android turns into the given 0–100 strength
 * (`WifiManager.calculateSignalLevel` maps -100 to -55 dBm onto 0 to 99).
 */
function rssiFromStrength(strength: number) {
  return Math.round(-100 + (Math.min(strength, 99) * 45) / 99);
}

type WifiOptions = {
  strength: number;
  frequency: number;
  linkSpeed: number;
  ssid?: string | null;
  isInternetReachable?: boolean;
  isConnectionExpensive?: boolean;
  /** Defaults to the dBm that matches `strength`. */
  rssi?: number | null;
  standard?: WifiStandard | null;
  security?: WifiSecurity | null;
};

function wifi({
  strength,
  frequency,
  linkSpeed,
  ssid = "Password is pizza 5G",
  isInternetReachable = true,
  isConnectionExpensive = false,
  rssi = rssiFromStrength(strength),
  standard = "11ac",
  security = "wpa_wpa2",
}: WifiOptions): SimulatedNetwork {
  const isHidden = ssid === null;

  return {
    wifiDetails: { rssi, standard, security },
    netInfo: {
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

/** Non-Wi-Fi readings have no Wi-Fi details. */
function withoutWifi(netInfo: NetInfoState | null): SimulatedNetwork {
  return { netInfo, wifiDetails: null };
}

export function getSimulatedNetwork(
  scenario: SimulationScenario,
): SimulatedNetwork {
  switch (scenario) {
    case "wifi_excellent":
      return wifi({ strength: 92, frequency: 5180, linkSpeed: 866 });
    case "wifi_good":
      return wifi({
        strength: 55,
        frequency: 5745,
        linkSpeed: 433,
        standard: "11ax",
        security: "wpa3",
      });
    case "wifi_fair":
      return wifi({ strength: 30, frequency: 5200, linkSpeed: 144 });
    case "wifi_weak":
      return wifi({
        strength: 12,
        frequency: 5240,
        linkSpeed: 24,
        standard: "11n",
      });
    case "wifi_2_4":
      return wifi({
        strength: 78,
        frequency: 2437,
        linkSpeed: 144,
        ssid: "Password is pizza 2.4G",
        standard: "11n",
      });
    case "wifi_6":
      // 6 GHz requires WPA3 (or Enhanced Open), and makes Wi-Fi 6 into 6E.
      return wifi({
        strength: 88,
        frequency: 5955,
        linkSpeed: 1201,
        standard: "11ax",
        security: "wpa3",
      });
    case "wifi_7":
      return wifi({
        strength: 95,
        frequency: 6115,
        linkSpeed: 2882,
        standard: "11be",
        security: "wpa3",
      });
    case "wifi_near_router":
      // Strength tops out at -55 dBm, so only the dBm shows how close it is.
      return wifi({
        strength: 100,
        frequency: 5180,
        linkSpeed: 1201,
        rssi: -34,
        standard: "11ax",
      });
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
    case "wifi_open":
      return wifi({
        strength: 64,
        frequency: 2412,
        linkSpeed: 72,
        ssid: "Free pizza Wi-Fi",
        standard: "11n",
        security: "open",
      });
    case "wifi_wep":
      return wifi({
        strength: 58,
        frequency: 2462,
        linkSpeed: 54,
        ssid: "Password is pizza 2.4G",
        standard: "legacy",
        security: "wep",
      });
    case "wifi_old_android":
      // Before Android 11 there is no standard, and before 12 no security.
      return wifi({
        strength: 72,
        frequency: 5180,
        linkSpeed: 433,
        standard: null,
        security: null,
      });
    case "wifi_disconnected":
      return withoutWifi(offline(true));
    case "cellular_5g":
      return withoutWifi(
        cellular({ generation: NetInfoCellularGeneration["5g"] }),
      );
    case "cellular_4g_wifi_off":
      return withoutWifi(
        cellular({
          generation: NetInfoCellularGeneration["4g"],
          isWifiEnabled: false,
        }),
      );
    case "cellular_3g":
      return withoutWifi(
        cellular({ generation: NetInfoCellularGeneration["3g"] }),
      );
    case "cellular_no_internet":
      return withoutWifi(
        cellular({
          generation: NetInfoCellularGeneration["4g"],
          isInternetReachable: false,
        }),
      );
    case "ethernet":
      return withoutWifi(connected(NetInfoStateType.ethernet));
    case "vpn":
      return withoutWifi(connected(NetInfoStateType.vpn));
    case "bluetooth":
      return withoutWifi(connected(NetInfoStateType.bluetooth));
    case "other":
      return withoutWifi(connected(NetInfoStateType.other));
    case "offline":
      return withoutWifi(offline(false));
    case "unknown":
      return withoutWifi({
        type: NetInfoStateType.unknown,
        isConnected: null,
        isInternetReachable: null,
        details: null,
      });
    case "checking":
      return withoutWifi(null);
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
