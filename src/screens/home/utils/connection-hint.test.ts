import { describe, expect, test } from "bun:test";
import {
  NetInfoCellularGeneration,
  type NetInfoState,
  NetInfoStateType,
  type NetInfoWifiState,
} from "@react-native-community/netinfo";

import {
  getSimulatedNetwork,
  type SimulationScenario,
} from "@/contexts/network-updates/simulation";
import type { WifiDetails } from "@/libs/wifi-details";

import { getConnectionHints, type HintId } from "./connection-hint";

function ids(netInfo: NetInfoState | null, wifiDetails?: WifiDetails | null) {
  return getConnectionHints(netInfo, wifiDetails).map((hint) => hint.id);
}

/** A healthy 5 GHz connection, with only the given fields changed. */
function wifi(
  details: Partial<NetInfoWifiState["details"]> = {},
  state: Partial<Pick<NetInfoWifiState, "isInternetReachable">> = {},
): NetInfoState {
  return {
    type: NetInfoStateType.wifi,
    isConnected: true,
    isInternetReachable: true,
    isWifiEnabled: true,
    ...state,
    details: {
      ssid: "Password is pizza 5G",
      bssid: "a4:2b:b0:c1:7e:52",
      strength: 90,
      frequency: 5180,
      linkSpeed: 433,
      rxLinkSpeed: 433,
      txLinkSpeed: 433,
      ipAddress: "192.168.0.42",
      subnet: "255.255.255.0",
      isConnectionExpensive: false,
      ...details,
    },
  };
}

function security(value: WifiDetails["security"]): WifiDetails {
  return { rssi: -60, standard: "11ac", security: value };
}

describe("getConnectionHints", () => {
  test("has no hints before the first reading", () => {
    expect(ids(null)).toEqual([]);
  });

  // The same states as Settings > Testing > Simulate network, so what is
  // checked by hand on the device is also checked here.
  test.each<[SimulationScenario, HintId[]]>([
    ["wifi_excellent", []],
    ["wifi_good", []],
    ["wifi_fair", ["fair_signal"]],
    ["wifi_weak", ["weak_signal", "slow_link"]],
    ["wifi_2_4", ["band_2_4"]],
    ["wifi_6", []],
    ["wifi_7", []],
    ["wifi_near_router", []],
    ["wifi_no_internet", ["wifi_no_internet"]],
    ["wifi_slow_link", ["slow_link"]],
    ["wifi_metered", ["metered_wifi"]],
    ["wifi_hidden", []],
    ["wifi_open", ["open_network", "band_2_4"]],
    ["wifi_wep", ["wep_network", "band_2_4"]],
    ["wifi_old_android", []],
    ["wifi_disconnected", ["wifi_disconnected"]],
    ["cellular_5g", []],
    ["cellular_4g_wifi_off", ["mobile_data"]],
    ["cellular_3g", ["slow_cellular"]],
    ["cellular_no_internet", ["cellular_no_internet"]],
    ["ethernet", []],
    ["vpn", ["vpn"]],
    ["bluetooth", []],
    ["other", []],
    ["offline", ["offline"]],
    ["unknown", []],
    ["checking", []],
  ])("simulated %p shows %p", (scenario, expected) => {
    const { netInfo, wifiDetails } = getSimulatedNetwork(scenario);

    expect(ids(netInfo, wifiDetails)).toEqual(expected);
  });

  describe("offline", () => {
    test("asks to choose a network when Wi-Fi is on", () => {
      const [hint] = getConnectionHints(
        getSimulatedNetwork("wifi_disconnected").netInfo,
      );

      expect(hint).toMatchObject({
        id: "wifi_disconnected",
        severity: "critical",
        action: "choose_network",
      });
    });

    test("opens the network settings when Wi-Fi is off", () => {
      const [hint] = getConnectionHints(getSimulatedNetwork("offline").netInfo);

      expect(hint).toMatchObject({
        id: "offline",
        severity: "critical",
        action: "open_network_settings",
      });
    });
  });

  describe("Wi-Fi signal", () => {
    test.each<[number, HintId[]]>([
      [0, ["weak_signal"]],
      [54, ["weak_signal"]],
      [55, ["fair_signal"]],
      [71, ["fair_signal"]],
      [72, []],
      [99, []],
    ])("%p%% shows %p", (strength, expected) => {
      expect(ids(wifi({ strength }))).toEqual(expected);
    });

    test("an unknown strength shows no signal hint", () => {
      expect(ids(wifi({ strength: null }))).toEqual([]);
    });

    test("opens the dBm sheet", () => {
      const [weak] = getConnectionHints(wifi({ strength: 40 }));
      const [fair] = getConnectionHints(wifi({ strength: 60 }));

      expect(weak.info).toBe("rssi");
      expect(fair.info).toBe("rssi");
    });
  });

  describe("link speed", () => {
    test.each<[number | null, HintId[]]>([
      [1, ["slow_link"]],
      [24, ["slow_link"]],
      [25, []],
      [null, []],
    ])("%p Mbps shows %p", (linkSpeed, expected) => {
      expect(ids(wifi({ linkSpeed }))).toEqual(expected);
    });
  });

  describe("2.4 GHz band", () => {
    test("suggests 5 GHz with a good signal", () => {
      expect(ids(wifi({ frequency: 2437, strength: 72 }))).toEqual([
        "band_2_4",
      ]);
    });

    test("does not suggest 5 GHz when the signal is only fair", () => {
      expect(ids(wifi({ frequency: 2437, strength: 71 }))).toEqual([
        "fair_signal",
      ]);
    });

    test("does not suggest 5 GHz without a strength", () => {
      expect(ids(wifi({ frequency: 2437, strength: null }))).toEqual([]);
    });

    test.each([5180, 5955, null])("is quiet on %p MHz", (frequency) => {
      expect(ids(wifi({ frequency }))).toEqual([]);
    });
  });

  describe("security", () => {
    test.each<[WifiDetails["security"], HintId[]]>([
      ["open", ["open_network"]],
      ["wep", ["wep_network"]],
      ["owe", []],
      ["wpa_wpa2", []],
      ["wpa3", []],
      ["wpa3_enterprise", []],
      [null, []],
    ])("%p shows %p", (value, expected) => {
      expect(ids(wifi(), security(value))).toEqual(expected);
    });

    test("no Wi-Fi details shows no security hint", () => {
      expect(ids(wifi(), null)).toEqual([]);
    });
  });

  describe("internet", () => {
    test("warns when Wi-Fi has no internet", () => {
      expect(ids(wifi({}, { isInternetReachable: false }))).toEqual([
        "wifi_no_internet",
      ]);
    });

    // Android has not checked yet: no news is not bad news.
    test("is quiet while reachability is unknown", () => {
      expect(ids(wifi({}, { isInternetReachable: null }))).toEqual([]);
    });
  });

  describe("cellular", () => {
    function cellular(
      cellularGeneration: NetInfoCellularGeneration | null,
    ): NetInfoState {
      return {
        type: NetInfoStateType.cellular,
        isConnected: true,
        isInternetReachable: true,
        isWifiEnabled: true,
        details: {
          cellularGeneration,
          carrier: "Pizza Mobile",
          isConnectionExpensive: true,
        },
      };
    }

    test.each<[NetInfoCellularGeneration | null, HintId[]]>([
      [NetInfoCellularGeneration["2g"], ["slow_cellular"]],
      [NetInfoCellularGeneration["3g"], ["slow_cellular"]],
      [NetInfoCellularGeneration["4g"], []],
      [NetInfoCellularGeneration["5g"], []],
      [null, []],
    ])("%p shows %p", (generation, expected) => {
      expect(ids(cellular(generation))).toEqual(expected);
    });

    test("names the generation in the message", () => {
      const [hint] = getConnectionHints(
        cellular(NetInfoCellularGeneration["2g"]),
      );

      expect(hint.params).toEqual({ generation: "2G" });
    });
  });

  test("a VPN that is not connected shows nothing", () => {
    expect(
      ids({
        type: NetInfoStateType.vpn,
        isConnected: false,
        isInternetReachable: false,
        details: { isConnectionExpensive: false },
      }),
    ).toEqual([]);
  });

  describe("order", () => {
    // Everything wrong at once, on purpose.
    const hints = getConnectionHints(
      wifi(
        {
          strength: 30,
          frequency: 2437,
          linkSpeed: 6,
          isConnectionExpensive: true,
        },
        { isInternetReachable: false },
      ),
      security("open"),
    );

    test("puts critical first, then warnings, then info", () => {
      const severities = hints.map((hint) => hint.severity);

      expect(severities).toEqual(
        [...severities].sort((a, b) => {
          const order = ["critical", "warning", "info"];
          return order.indexOf(a) - order.indexOf(b);
        }),
      );
      expect(severities[0]).toBe("critical");
    });

    test("keeps the catalog order inside each severity", () => {
      expect(hints.map((hint) => hint.id)).toEqual([
        "wifi_no_internet",
        "weak_signal",
        "slow_link",
        "open_network",
        "metered_wifi",
      ]);
    });

    test("info hints never come before a fair signal", () => {
      const fair = getConnectionHints(
        wifi({ strength: 60, isConnectionExpensive: true }),
      );

      expect(fair.map((hint) => hint.id)).toEqual([
        "fair_signal",
        "metered_wifi",
      ]);
    });
  });
});
