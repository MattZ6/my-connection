import type { WifiSecurity, WifiStandard } from "@/libs/wifi-details";

import type { WifiBand } from "./format";
import type { SignalTone } from "./signal-quality";

/** What a details row explains when tapped, with the network's own value. */
export type DetailInfoTopic =
  | { kind: "rssi"; rssi: number }
  | { kind: "standard"; standard: WifiStandard; band: WifiBand | null }
  | { kind: "security"; security: WifiSecurity };

export type DetailInfoItem = {
  /** i18n key under `home.details.info.<kind>.items`. */
  key: string;
  tone: SignalTone;
  isCurrent: boolean;
};

export type DetailInfo = {
  kind: DetailInfoTopic["kind"];
  items: DetailInfoItem[];
  /** The current network deserves a real warning (open or WEP). */
  isAtRisk: boolean;
};

type Option = { key: string; tone: SignalTone };

// Common Wi-Fi guidance: -67 dBm is the usual minimum for video calls and
// streaming. Each entry is the lowest value (inclusive) of its range.
const RSSI_RANGES: (Option & { min: number })[] = [
  { key: "excellent", tone: "success", min: -50 },
  { key: "good", tone: "success", min: -67 },
  { key: "fair", tone: "caution", min: -75 },
  { key: "weak", tone: "danger", min: -85 },
  { key: "very_weak", tone: "danger", min: Number.NEGATIVE_INFINITY },
];

const STANDARD_OPTIONS: Option[] = [
  { key: "wifi_7", tone: "success" },
  { key: "wifi_6e", tone: "success" },
  { key: "wifi_6", tone: "success" },
  { key: "wifi_5", tone: "success" },
  { key: "wifi_4", tone: "caution" },
  { key: "legacy", tone: "danger" },
];

// WiGig is rare, so it is only listed when it is the current standard.
const WIGIG: Option = { key: "wigig", tone: "neutral" };

const SECURITY_OPTIONS: Option[] = [
  { key: "wpa3", tone: "success" },
  { key: "wpa_wpa2", tone: "success" },
  { key: "enterprise", tone: "success" },
  { key: "owe", tone: "caution" },
  { key: "wep", tone: "danger" },
  { key: "open", tone: "danger" },
];

// Uncommon types, only listed when they are the current one.
const OTHER_SECURITY: Record<string, Option> = {
  passpoint: { key: "passpoint", tone: "success" },
  dpp: { key: "dpp", tone: "success" },
  wapi: { key: "wapi", tone: "neutral" },
  other: { key: "other", tone: "neutral" },
};

function getStandardKey(standard: WifiStandard, band: WifiBand | null) {
  switch (standard) {
    case "11be":
      return "wifi_7";
    case "11ax":
      return band === "6" ? "wifi_6e" : "wifi_6";
    case "11ac":
      return "wifi_5";
    case "11n":
      return "wifi_4";
    case "11ad":
      return "wigig";
    case "legacy":
      return "legacy";
  }
}

function getSecurityKey(security: WifiSecurity) {
  switch (security) {
    case "wpa_wpa2_enterprise":
    case "wpa3_enterprise":
      return "enterprise";
    default:
      return security;
  }
}

function withCurrent(options: Option[], currentKey: string) {
  return options.map((option) => ({
    ...option,
    isCurrent: option.key === currentKey,
  }));
}

/** The options of a topic, in order from best to worst, with the current one marked. */
export function getDetailInfo(topic: DetailInfoTopic): DetailInfo {
  switch (topic.kind) {
    case "rssi": {
      const current = RSSI_RANGES.find((range) => topic.rssi >= range.min);

      return {
        kind: "rssi",
        items: withCurrent(RSSI_RANGES, current?.key ?? ""),
        isAtRisk: false,
      };
    }

    case "standard": {
      const key = getStandardKey(topic.standard, topic.band);
      const options =
        key === "wigig" ? [WIGIG, ...STANDARD_OPTIONS] : STANDARD_OPTIONS;

      return {
        kind: "standard",
        items: withCurrent(options, key),
        isAtRisk: false,
      };
    }

    case "security": {
      const key = getSecurityKey(topic.security);
      const extra = OTHER_SECURITY[key];
      const options = extra ? [...SECURITY_OPTIONS, extra] : SECURITY_OPTIONS;

      return {
        kind: "security",
        items: withCurrent(options, key),
        isAtRisk: key === "open" || key === "wep",
      };
    }
  }
}
