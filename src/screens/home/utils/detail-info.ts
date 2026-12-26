import type { WifiSecurity, WifiStandard } from "@/libs/wifi-details";

import type { WifiBand } from "./format";
import { SIGNAL_RSSI_THRESHOLDS, type SignalTone } from "./signal-quality";

/** What a details row explains when tapped, with the network's own value. */
export type DetailInfoTopic =
  | { kind: "rssi"; rssi: number }
  | { kind: "standard"; standard: WifiStandard; band: WifiBand | null }
  | { kind: "security"; security: WifiSecurity }
  | { kind: "band"; band: WifiBand | null }
  | { kind: "link_speed" }
  | { kind: "metered"; isMetered: boolean };

export type DetailInfoItem = {
  /** i18n key under `home.details.info.<kind>.items`. */
  key: string;
  tone: SignalTone;
  /** Drawn in place of the tone dot. */
  icon?: "download" | "upload";
  isCurrent: boolean;
};

export type DetailInfo = {
  kind: DetailInfoTopic["kind"];
  items: DetailInfoItem[];
  /** The current network deserves a real warning (open or WEP). */
  isAtRisk: boolean;
};

type Option = Pick<DetailInfoItem, "key" | "tone" | "icon">;

// The app's one signal scale, the same levels as the Home's quality label.
// Each entry is the lowest value (inclusive) of its range.
const RSSI_RANGES: (Option & { min: number })[] = [
  { key: "excellent", tone: "success", min: SIGNAL_RSSI_THRESHOLDS.excellent },
  { key: "good", tone: "success", min: SIGNAL_RSSI_THRESHOLDS.good },
  { key: "fair", tone: "caution", min: SIGNAL_RSSI_THRESHOLDS.fair },
  { key: "weak", tone: "danger", min: Number.NEGATIVE_INFINITY },
];

// Fastest first, like the other sheets. Still trade-offs (2.4 GHz reaches
// farther), so none is marked as good or bad.
const BAND_OPTIONS: Option[] = [
  { key: "6", tone: "neutral" },
  { key: "5", tone: "neutral" },
  { key: "2_4", tone: "neutral" },
];

// What each direction means; there is no "current" one.
const LINK_SPEED_OPTIONS: Option[] = [
  { key: "download", tone: "neutral", icon: "download" },
  { key: "upload", tone: "neutral", icon: "upload" },
];

const METERED_OPTIONS: Option[] = [
  { key: "no", tone: "neutral" },
  { key: "yes", tone: "caution" },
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

/**
 * The options of a topic (from best to worst where there is a best), with
 * the current one marked.
 */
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

    case "band":
      return {
        kind: "band",
        items: withCurrent(BAND_OPTIONS, topic.band ?? ""),
        isAtRisk: false,
      };

    case "link_speed":
      return {
        kind: "link_speed",
        items: withCurrent(LINK_SPEED_OPTIONS, ""),
        isAtRisk: false,
      };

    case "metered":
      return {
        kind: "metered",
        items: withCurrent(METERED_OPTIONS, topic.isMetered ? "yes" : "no"),
        isAtRisk: false,
      };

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
