import { strengthFromRssi } from "@/libs/wifi-details";

export type SignalQualityKey =
  "no_signal" | "weak" | "fair" | "good" | "excellent";

export type SignalTone = "neutral" | "danger" | "caution" | "success";

export type SignalQuality = {
  key: SignalQualityKey;
  level: 0 | 1 | 2 | 3 | 4;
  tone: SignalTone;
};

/**
 * The one signal scale of the app, in dBm: the lowest value (inclusive) of
 * each level. Below `fair` is weak. -67 dBm is the usual minimum for video
 * calls and streaming.
 */
export const SIGNAL_RSSI_THRESHOLDS = {
  excellent: -55,
  good: -67,
  fair: -75,
} as const;

/**
 * The same scale in strength %, for the Home (it shows NetInfo's strength,
 * which every reading has): a value below `weak` is weak, below `fair` is
 * fair, below `good` is good, otherwise excellent. Derived from the dBm
 * thresholds, so both always agree.
 */
export const SIGNAL_THRESHOLDS = {
  weak: strengthFromRssi(SIGNAL_RSSI_THRESHOLDS.fair),
  fair: strengthFromRssi(SIGNAL_RSSI_THRESHOLDS.good),
  good: strengthFromRssi(SIGNAL_RSSI_THRESHOLDS.excellent),
} as const;

export function getSignalQuality(strength: number | null): SignalQuality {
  if (strength === null) {
    return { key: "no_signal", level: 0, tone: "neutral" };
  }

  if (strength < SIGNAL_THRESHOLDS.weak) {
    return { key: "weak", level: 1, tone: "danger" };
  }

  if (strength < SIGNAL_THRESHOLDS.fair) {
    return { key: "fair", level: 2, tone: "caution" };
  }

  if (strength < SIGNAL_THRESHOLDS.good) {
    return { key: "good", level: 3, tone: "success" };
  }

  return { key: "excellent", level: 4, tone: "success" };
}
